import { RouterModule, Routes } from '@angular/router';
import { Alumnos } from './alumnos/alumnos';
import { NgModule } from '@angular/core';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/tablaAlumnos',
    pathMatch: 'full',
  },
  {
    path: 'tablaAlumnos',
    component: Alumnos,
  },
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
