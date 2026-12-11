import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { AnotacaoForm } from './pages/anotacao-form/anotacao-form';
import { Anotacoes } from './pages/anotacoes/anotacoes';
import { Cadastro } from './pages/cadastro/cadastro';
import { ConsultaForm } from './pages/consulta-form/consulta-form';
import { Consultas } from './pages/consultas/consultas';
import { Login } from './pages/login/login';
import { PacienteForm } from './pages/paciente-form/paciente-form';
import { PacientePainel } from './pages/paciente-painel/paciente-painel';
import { Pacientes } from './pages/pacientes/pacientes';

export const routes: Routes = [
    { path: '', redirectTo: 'pacientes', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'cadastro', component: Cadastro },
  { path: 'pacientes', component: Pacientes, canActivate: [authGuard] },
  { path: 'pacientes/novo', component: PacienteForm, canActivate: [authGuard] },
  { path: 'pacientes/:id', component: PacientePainel, canActivate: [authGuard] },
  { path: 'pacientes/:id/editar', component: PacienteForm, canActivate: [authGuard] },
  { path: 'consultas', component: Consultas, canActivate: [authGuard] },
  { path: 'consultas/nova', component: ConsultaForm, canActivate: [authGuard] },
  { path: 'consultas/:id/editar', component: ConsultaForm, canActivate: [authGuard] },
  { path: 'anotacoes', component: Anotacoes, canActivate: [authGuard] },
  { path: 'anotacoes/nova', component: AnotacaoForm, canActivate: [authGuard] },
  { path: 'anotacoes/:id/editar', component: AnotacaoForm, canActivate: [authGuard] },
  { path: '**', redirectTo: 'pacientes' }
];
