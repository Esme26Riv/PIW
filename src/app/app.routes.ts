import { Routes } from '@angular/router';
import { ContactoComponent } from './contacto/contacto';
import { Login } from './login/login';
import { SignupComponent } from './signup/signup';

export const routes: Routes = [
  { path: '', component: ContactoComponent },
  { path: 'login', component: Login },
  { path: 'signup', component: SignupComponent }
];