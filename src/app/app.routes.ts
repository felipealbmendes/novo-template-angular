import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth.guard';
import { Callback } from './features/auth/callback';
import { AppShell } from './core/layout/app-shell/app-shell';

export const routes: Routes = [
  { path: 'auth/callback', component: Callback },
  {
    path: '',
    component: AppShell,
    //canActivate: [authGuard],
    children: [],
  },
];
