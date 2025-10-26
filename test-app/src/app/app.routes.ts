import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => {
      return import('./home/home').then(({ Home }) => Home);
    },
  },
  {
    path: 'counter',
    loadComponent: () => {
      return import('./counter/counter').then(({ Counter }) => Counter);
    },
  },
  {
    path: 'todos',
    loadComponent: () => {
      return import('./todos/todos').then(({ Todos }) => Todos);
    },
  },
];
