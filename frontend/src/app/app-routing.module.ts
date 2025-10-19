import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { LoginComponent } from './modules/auth/pages/login/login.component';
import { DashboardComponent } from './modules/dashboard/pages/dashboard/dashboard.component';

const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { 
    path: 'dashboard', 
    component: DashboardComponent,
    canActivate: [AuthGuard]
  },
  // Módulos lazy-loaded comentados até serem criados
  // {
  //   path: 'pacientes',
  //   loadChildren: () => import('./modules/pacientes/pacientes.module').then(m => m.PacientesModule),
  //   canActivate: [AuthGuard]
  // },
  // {
  //   path: 'medicos',
  //   loadChildren: () => import('./modules/medicos/medicos.module').then(m => m.MedicosModule),
  //   canActivate: [AuthGuard]
  // },
  // {
  //   path: 'agendamentos',
  //   loadChildren: () => import('./modules/agendamentos/agendamentos.module').then(m => m.AgendamentosModule),
  //   canActivate: [AuthGuard]
  // },
  // {
  //   path: 'exames',
  //   loadChildren: () => import('./modules/exames/exames.module').then(m => m.ExamesModule),
  //   canActivate: [AuthGuard]
  // },
  { path: '**', redirectTo: '/dashboard' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
