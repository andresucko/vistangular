import { Routes } from '@angular/router';
import { authGuard } from './auth.guard';

export const APP_ROUTES: Routes = [
  {
    path: 'auth',
    loadComponent: () => import('./components/auth/auth.component').then(m => m.AuthComponent),
  },
  {
    path: 'list',
    loadComponent: () => import('./components/shopping-container/shopping-container.component').then(m => m.ShoppingContainerComponent),
    canActivate: [authGuard],
  },
  {
    path: '',
    redirectTo: '/list',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: '/list',
  }
];
