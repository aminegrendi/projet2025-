import { Routes } from '@angular/router';
import { LoginComponent } from './Components/login/login.component';
import { InscriptionComponent } from './Components/inscription/inscription.component';
import { AdminCuentasComponent } from './Components/admin-cuentas/admin-cuentas.component';
import { MenuInvernaderosComponent } from './Components/menu-invernaderos/menu-invernaderos.component';
import { RegistrarInvernaderoComponent } from './Components/registrar-invernadero/registrar-invernadero.component';
import { EditarInvernaderoComponent } from './Components/editar-invernadero/editar-invernadero.component';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'inscription', component: InscriptionComponent },
  { path: 'admin-cuentas', component: AdminCuentasComponent },
  { path: 'menu-invernaderos', component: MenuInvernaderosComponent },
  { path: 'invernaderos/registrar', component: RegistrarInvernaderoComponent },
  { path: 'editar-invernadero/:id', component: EditarInvernaderoComponent },
  { path: '', redirectTo: '/login', pathMatch: 'full' },

]