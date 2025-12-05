import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { InicioComponent } from './paginas/inicio/inicio.component';
import { InstalacionComponent } from './paginas/instalacion/instalacion.component';
import { HolaMundoComponent } from './paginas/hola-mundo/hola-mundo.component';
import { ComponentesComponent } from './paginas/componentes/componentes.component';
import { EjemploPracticoComponent } from './paginas/ejemplo-practico/ejemplo-practico.component';
import { ConclusionesComponent } from './paginas/conclusiones/conclusiones.component';

const routes: Routes = [
  { path: '', component: InicioComponent },
  { path: 'instalacion', component: InstalacionComponent },
  { path: 'hola-mundo', component: HolaMundoComponent },
  { path: 'componentes', component: ComponentesComponent },
  { path: 'ejemplo-practico', component: EjemploPracticoComponent },
  { path: 'conclusiones', component: ConclusionesComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

