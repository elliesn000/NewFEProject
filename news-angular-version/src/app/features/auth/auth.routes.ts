import { Routes } from '@angular/router';
import { Login } from './login/login';

// Export default để lazy-load gọn gàng từ app.routes.ts
export default [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login, title: 'Login' },
] as Routes;