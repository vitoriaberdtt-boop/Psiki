# Psiki 

## O que é?
 
O Psiki é uma plataforma web para psicólogos organizarem a rotina clínica em um só lugar. Cada profissional cria sua conta, faz login com segurança e gerencia seus próprios pacientes, sua agenda semanal de consultas e suas anotações rápidas em formato de post-its. Os dados de cada psicólogo ficam totalmente isolados dos demais.

### O que diferencia o Psiki de outras plataformas?

O Psiki une duas coisas principais da rotina de um psicólogo: a agenda semana de consultas e o bloco de notas com anotações diversas (observações sobre o paciente e notas gerais sobre o dia a dia). O Psiki facilita a organização dos psicólogos autónomos, e vem em formato desktop, tablet e mobile.

### **Acesse em:** [psiki.vercel.app](https://psiki.vercel.app/)

---
 
## Stack Tecnológica

### Banco de Dados & Infra

- PostgreSQL 16
- Docker
- Neon

### Back-end

- Java 17
- Spring Boot 3 (Spring Web, Spring Data JPA)
- Spring Security (OAuth2 Resource Server, JWT, BCrypt)
- Jakarta Bean Validation
- Lombok

### Front-end

- Angular 22 (Signals, Reactive Forms, HttpClient)
- TypeScript
- HTML5
- CSS3

### Deploy

- Render (back-end)
- Vercel (front-end)
 
---
## Funcionalidades/Telas 
 
**Cadastro e login de psicólogo**
 
- Criação de conta com validação de dados e unicidade de e-mail.
- Exibição do apelido (ou do nome completo) na barra de navegação após o login.

<p align="center">
  <img src="./docs/telas/tela-cadastro.png" width="400">
  <img src="./docs/telas/tela-login.png" width="400">
</p>
 
**Gestão de pacientes**
 
- Campo de pesquisa único que busca ao mesmo tempo por nome ou e-mail.
- Cadastro com serviço (`PARTICULAR` ou `CONVÊNIO`), CPF, telefone, data de nascimento e campo livre para observações clínicas.
- Painel individual para visualizar, editar e excluir o paciente de forma permanente.

<p align="center">
  <img src="./docs/telas/tela-buscar-paciente.png" width="400">
  <img src="./docs/telas/tela-novo-paciente.png" width="400">
  <img src="./docs/telas/tela-ver-paciente.png" width="400">
</p>
 
**Agenda semanal de consultas**
 
- Grade de visualização em 6 colunas (segunda a sábado), com o nome do paciente, o horário e a modalidade da consulta (`ONLINE` ou `PRESENCIAL`) em ordem.
- Criação, edição e exclusão de consultas direto pela seleção na grade.

<p align="center">
  <img src="./docs/telas/tela-buscar-consulta.png" width="400">
  <img src="./docs/telas/tela-nova-consulta.png" width="400">
</p>
 
**Mural de anotações (post-its)**
 
- Anotações exibidas em cards de post-it, com título, texto e botões diretos de **Editar** e **Excluir**.
- Filtro instantâneo por título.

<p align="center">
  <img src="./docs/telas/tela-buscar-anotacao.png" width="400">
  <img src="./docs/telas/tela-nova-anotacao.png" width="400">
</p>
 
**Feedback visual (toasts)**
 
- Notificações flutuantes informam o sucesso ou o erro retornado pela API em todas as operações (cadastro, login, criação, edição e exclusão).


---
## Como executar localmente

### 1. Banco de dados (Docker)

Na pasta `data/` (onde está o `docker-compose.yml`), suba o container do PostgreSQL:

```bash
docker compose up -d
```

### 2. Back-end (Spring Boot)

Na pasta `api-psiki/`, configure as variáveis de ambiente do banco e do JWT no `application.yaml` (ou nas variáveis do sistema) e execute a aplicação:

```bash
./mvnw spring-boot:run
```

### 3. Front-end (Angular)

Na pasta `app-psiki/`, instale as dependências e inicie o servidor de desenvolvimento:

```bash
npm install
ng serve
```
Obs.: As variáveis de ambiente definidas no docker-compose.yaml servem apenas para facilitar a execução local da aplicação e não correspondem às credenciais do banco hospedado na nuvem (Neon).

---
## Documentação

Ver documentação completa em: [docs](./docs/DOCUMENTACAO.md)


## Licença

Este projeto está sob a licença [MIT](./LICENSE)

## Contato

Ficou com dúvidas de como usar/executar, encontrou algum bug ou tem sugestões de melhoria? Pode falar comigo!

- <a href= "https://www.linkedin.com/in/vitoria-berdtt/">LinkedIn</a>
- <a href="mailto:vitoria.berdtt@gmail.com">Gmail</a>

---

"A força de vontade é como um músculo: quanto mais decisões você toma ao longo do dia sem uma rotina definida, mais rápido ela se esgota." - Roy Baumeiste