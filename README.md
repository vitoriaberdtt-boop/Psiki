# Psiki — Documentação
 
## 1. O que é o Psiki?
 
O Psiki é uma plataforma web para psicólogos organizarem a rotina clínica em um só lugar. Cada profissional cria sua conta, faz login com segurança e gerencia seus próprios pacientes, sua agenda semanal de consultas e suas anotações rápidas em formato de post-its. Os dados de cada psicólogo ficam totalmente isolados dos demais.

### 1.1. O que diferencia o Psiki de outras plataformas?

O Psiki une duas coisas principais da rotina de um psicólogo: a agenda semana de consultas e o bloco de notas com anotações diversas (observações sobre o paciente e notas gerais sobre o dia a dia). O Psiki facilita a organização dos psicólogos autónomos, e vem em formato desktop, tablet e mobile.
 
---
 
## 2. Stack Tecnológica
 
### Banco de Dados (`data/`)
 
- **PostgreSQL 16 (Alpine)** executado via **Docker Compose**.
- Script `schema.sql` com integridade referencial (`FOREIGN KEY` com `ON DELETE CASCADE`) e restrições de domínio (`CHECK` para tipos de serviço e dias da semana, `UNIQUE` para o e-mail do psicólogo).
 
### Back-end (`api/`)
 
- **Java 17** e **Spring Boot 3**
- **Spring Web** (API RESTful)
- **Spring Data JPA** (persistência e consultas customizadas com JPQL)
- **Spring Security + OAuth2 Resource Server** (autenticação stateless com tokens **JWT** assinados em **HS256** e senhas criptografadas com **BCrypt**)
- **Jakarta Bean Validation** (validação declarativa dos dados de entrada)
- **Lombok** (menos código repetitivo nas entidades e na injeção de dependências)
 
### Front-end (`app/`)
 
- **Angular 22** com **TypeScript**
- **Injeção de dependências via `inject()`** e decorator `@Service()`
- **Angular Signals** (`signal()`) para estado reativo local
- **Reactive Forms** (`FormBuilder`, `Validators`)
- **HttpClient** com **Interceptor** e **Route Guard** funcionais
- **CSS3 global** (`styles.css`) com variáveis de tema (`:root`), fontes (`Poppins` e `Alkatra`) e layout responsivo
 
---
 
## 3. Como o Projeto Funciona 
 
### 3.1. Arquitetura em Camadas do Back-end (`api-psiki`)
 
O back-end separa claramente as responsabilidades de cada camada:
 
```text
br.com.api_psiki/
├── config/          # Segurança (JWT, BCrypt, CORS), UserDetailsService e GlobalExceptionHandler
├── controller/      # Endpoints REST, recebimento de requisições e códigos HTTP
├── domain/          # Entidades JPA (Psicologo, Paciente, Consulta, Anotacao) e Enums (Servico, DiaSemana)
├── dto/
│   ├── request/     # Records de entrada validados com Bean Validation
│   └── response/    # Records imutáveis de saída da API
├── repository/      # Interfaces Spring Data JPA e queries de filtro
└── service/         # Lógica da aplicação, vínculo com o psicólogo logado e conversão DTO <-> Entidade
```
 
**Fluxo de uma requisição na API:**
 
1. O cliente envia uma requisição HTTP para o Controller (`@RestController`).
2. O filtro do Spring Security valida o token JWT no cabeçalho `Authorization` (exceto nas rotas públicas `/auth/cadastro` e `/auth/login`).
3. O Bean Validation (`@Valid`) valida os campos do Request record. Se houver erro, o `GlobalExceptionHandler` captura a `MethodArgumentNotValidException` e retorna `400 Bad Request` com os detalhes dos campos.
4. O Service recupera o psicólogo autenticado pelo `SecurityContextHolder`, aplica a lógica da aplicação e aciona o Repository.
5. O Repository executa a operação no PostgreSQL, sempre filtrando pelo `psicologo_id` do usuário logado, o que impede o acesso ou a alteração de registros de terceiros.
6. O Service converte a entidade em um Response record e devolve ao Controller.
 
### 3.2. Autenticação com JWT e Segurança
 
**Cadastro (`POST /auth/cadastro`):**
 
- Verifica se o e-mail já existe (`existsByEmail`). Se existir, retorna `400 Bad Request`.
- Criptografa a senha com `BCryptPasswordEncoder` antes de salvar no banco.
 
**Login (`POST /auth/login`):**
 
- O `AuthenticationManager` valida as credenciais consultando o `PsicologoUserDetailsService`.
- Se forem válidas, o `AuthService` usa o `JwtEncoder` (chave simétrica HmacSHA256) para emitir um token JWT com:
  - `issuer`: `"api-psiki"`
  - `subject`: e-mail do psicólogo
  - `claim("id")`: ID numérico do psicólogo
  - `expiresAt`: expiração em 8 horas
- A API retorna o token, o `nomeCompleto` e o `apelido`.
 
**Sessão no Front-end:**
 
- O `AuthService` guarda o token e o nome de exibição (o apelido, se houver, ou o nome completo) no `localStorage`.
- Em cada requisição HTTP, o `authInterceptor` clona a requisição e adiciona o cabeçalho `Authorization: Bearer <token>`.
- Se a API retornar `401 Unauthorized` (token expirado ou inválido), o interceptor executa `logout()` e redireciona para `/login`.
 
### 3.3. Endpoints da API REST
 
#### Autenticação (`/auth`) — Público
 
| Método | Rota             | Descrição                                          |
| ------ | ---------------- | -------------------------------------------------- |
| POST   | `/auth/cadastro` | Cadastra um novo psicólogo com senha criptografada |
| POST   | `/auth/login`    | Autentica o psicólogo e retorna o token JWT        |
 
#### Pacientes (`/pacientes`) — Requer token JWT
 
| Método | Rota              | Descrição                                                |
| ------ | ----------------- | -------------------------------------------------------- |
| GET    | `/pacientes?filtro=` | Lista os pacientes do psicólogo, filtrando por nome ou e-mail |
| GET    | `/pacientes/{id}` | Busca os detalhes completos de um paciente               |
| POST   | `/pacientes`      | Cadastra um paciente vinculado ao psicólogo autenticado  |
| PUT    | `/pacientes/{id}` | Atualiza os dados e as observações de um paciente        |
| DELETE | `/pacientes/{id}` | Exclui um paciente permanentemente (e suas consultas, em cascata) |
 
#### Consultas (`/consultas`) — Requer token JWT
 
| Método | Rota              | Descrição                                               |
| ------ | ----------------- | ------------------------------------------------------- |
| GET    | `/consultas`      | Lista todas as consultas do psicólogo, ordenadas por horário |
| GET    | `/consultas/{id}` | Busca os dados de uma consulta                          |
| POST   | `/consultas`      | Agenda uma nova consulta para um paciente (segunda a sábado) |
| PUT    | `/consultas/{id}` | Edita paciente, dia da semana ou horário da consulta    |
| DELETE | `/consultas/{id}` | Remove uma consulta da agenda                           |
 
#### Anotações (`/anotacoes`) — Requer token JWT
 
| Método | Rota                 | Descrição                                        |
| ------ | -------------------- | ------------------------------------------------ |
| GET    | `/anotacoes?filtro=` | Lista as anotações do psicólogo, filtrando por título |
| GET    | `/anotacoes/{id}`    | Busca uma anotação                               |
| POST   | `/anotacoes`         | Cria uma anotação (título e texto)               |
| PUT    | `/anotacoes/{id}`    | Edita o título ou o texto de uma anotação        |
| DELETE | `/anotacoes/{id}`    | Exclui uma anotação                              |
 
### 3.4. Rotas e Arquitetura do Front-end (`app/src/app`)
 
As rotas ficam em `app.routes.ts`. As rotas protegidas usam o `authGuard`, que redireciona usuários não autenticados para `/login`.
 
| Rota                      | Componente      | Acesso    | Descrição                                          |
| ------------------------- | --------------- | --------- | -------------------------------------------------- |
| `/login`                  | Login           | Público   | Autenticação do psicólogo                          |
| `/cadastro`               | Cadastro        | Público   | Criação de nova conta de psicólogo                 |
| `/pacientes`              | Pacientes       | Protegido | Listagem e busca de pacientes por nome ou e-mail   |
| `/pacientes/novo`         | PacienteForm    | Protegido | Formulário de cadastro de paciente                 |
| `/pacientes/:id`          | PacientePainel  | Protegido | Painel do paciente com observações, editar e excluir |
| `/pacientes/:id/editar`   | PacienteForm    | Protegido | Formulário de edição de paciente                   |
| `/consultas`              | Consultas       | Protegido | Grade semanal de consultas (segunda a sábado)      |
| `/consultas/nova`         | ConsultaForm    | Protegido | Agendamento de nova consulta                       |
| `/consultas/:id/editar`   | ConsultaForm    | Protegido | Edição de consulta existente                       |
| `/anotacoes`              | Anotacoes       | Protegido | Mural de post-its com busca por título             |
| `/anotacoes/nova`         | AnotacaoForm    | Protegido | Criação de nova anotação                           |
| `/anotacoes/:id/editar`   | AnotacaoForm    | Protegido | Edição de anotação existente                       |
 
---
 
## 4. Funcionalidades da Plataforma
 
**Cadastro e login de psicólogo**
 
- Validação de campos obrigatórios, limite de caracteres e unicidade de e-mail.
- Exibição do apelido (ou do nome completo) na barra de navegação após o login.
 
**Gestão de pacientes**
 
- Campo de pesquisa único que busca ao mesmo tempo por nome ou e-mail (`LIKE` sem diferenciar maiúsculas de minúsculas).
- Cadastro com serviço (`PARTICULAR` ou `CONVÊNIO`), CPF, telefone, data de nascimento e campo livre para observações clínicas.
- Painel individual para visualizar, editar e excluir o paciente de forma permanente.
 
**Agenda semanal de consultas**
 
- Visualização em 6 colunas (segunda a sábado), com o nome do paciente e o horário, em ordem.
- Ao selecionar um horário na grade, os botões globais **Editar** e **Excluir** são habilitados no topo da agenda, junto ao botão **+ Nova consulta**.
 
**Mural de anotações (post-its)**
 
- Anotações exibidas em cards de post-it, com título, texto e botões diretos de **Editar** e **Excluir**.
- Filtro instantâneo por título.
 
**Feedback visual (toasts)**
 
- Notificações flutuantes informam o sucesso ou o erro retornado pela API em todas as operações (cadastro, login, criação, edição e exclusão).
 
---

## 5. Boas Práticas Aplicadas
 
### 5.1. Uso de `record` nos DTOs (request e response)
 
Os DTOs foram criados como `record` do Java, e não como classes comuns:
 
- **Dados não podem ser alterados:** depois de criado, o objeto não muda, o que evita erros durante o processamento.
- **Menos código:** o Java gera automaticamente o construtor, os métodos de acesso (como `request.email()`), `equals()`, `hashCode()` e `toString()`.
- **Dados sensíveis protegidos:** as entidades do banco (`@Entity`) não são enviadas diretamente pela API. Isso evita expor informações como a senha criptografada.
 
### 5.2. Tratamento de Erros e Separação entre Psicólogos
 
- **Tratamento de erros em um só lugar (`GlobalExceptionHandler`, com `@RestControllerAdvice`):** todos os erros da API seguem o mesmo formato JSON (`{ "mensagem": "...", "erros": {...} }`). Assim, os controllers não precisam repetir `try/catch`, e o front-end consegue mostrar mensagens claras ao psicólogo.
- **Cada psicólogo acessa só os próprios dados:** toda leitura, edição e exclusão usa o `psicologo_id` do token JWT. Dessa forma, um psicólogo não consegue ver nem alterar os registros de outro.
 
### 5.3. Injeção de Dependências com `inject()` (Angular 22)
 
Em todo o front-end (serviços `@Service()`, páginas, guards e interceptors), as dependências, ou seja, os outros serviços de que o código precisa, são recebidas com a função `inject()` e não pelo construtor:
 
- **Exigência do Angular 22:** o decorator `@Service()` pede o uso de `inject()` no lugar do construtor.
- **Menos código:** não é necessário declarar parâmetros no construtor, o que deixa os arquivos `.ts` menores e padronizados.
 
### 5.4. Estado das Telas com Angular Signals (`signal()`)
 
O estado de cada tela (listas de pacientes, consultas e anotações, item selecionado na agenda como `consultaSelecionadaId` e indicadores de carregamento) é guardado em `signal()`:
 
- **Atualiza só o necessário:** quando um signal muda, apenas as partes da tela que dependem dele são atualizadas.
- **Templates mais simples:** junto com o controle de fluxo do Angular (`@if`, `@for`, `@empty`), o código do TypeScript e do HTML fica menos complexo.
 
### 5.5. Reactive Forms com Inicialização Direta
 
Todos os formulários (Login, Cadastro, PacienteForm, ConsultaForm e AnotacaoForm) usam Reactive Forms criados direto na propriedade (`form = this.fb.group({...})`):
 
- **Criação e tipagem no mesmo lugar:** o TypeScript reconhece os campos do formulário automaticamente.
- **Validações na classe do componente:** regras como `Validators.required`, `Validators.email` e `Validators.maxLength(...)` seguem as mesmas restrições do banco de dados e do Bean Validation do back-end.
- **Edição simples:** ao editar, métodos como `carregarPaciente`, `carregarConsulta` e `carregarAnotacao` buscam os dados na API e preenchem o formulário com `this.form.patchValue(...)`.
 
### 5.6. Componentes Reutilizáveis, Formulários Compartilhados e Guard/Interceptor Funcionais
 
**Componentes reutilizáveis (`src/app/components/`):**
 
- **Navbar:** barra de navegação das páginas autenticadas, com links ativos (`routerLinkActive`), nome ou apelido do psicólogo e botão de sair.
- **BarraBusca:** campo de pesquisa usado em Pacientes e Anotações, configurado com `@Input()` e `@Output()`.
- **PostitCard:** mostra uma anotação e seus botões Editar e Excluir.
- **Toast:** mensagem de aviso exibida na tela, adicionada no App raiz e ligada ao `NotificacaoService`.
 
**Formulários compartilhados (PacienteForm, ConsultaForm e AnotacaoForm):** cada componente verifica se a rota tem o parâmetro `:id` (via `ActivatedRoute`). Se tiver, abre em modo de edição; se não, em modo de criação. Assim, uma única tela serve para os dois casos.
 
**Guard e interceptor funcionais:** o `authGuard` redireciona para o login (usando `UrlTree`) quem não está autenticado. O `authInterceptor` adiciona o cabeçalho Bearer às requisições e trata as respostas 401. Os dois são funções simples que usam `inject()`.

---

"A força de vontade é como um músculo: quanto mais decisões você toma ao longo do dia sem uma rotina definida, mais rápido ela se esgota." - Roy Baumeiste