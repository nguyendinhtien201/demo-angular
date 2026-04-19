import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'vknowledge',
    loadChildren: () =>
      import('./vknowledge/vknowledge.module').then(m => m.VknowledgeModule)
  },
  {
    path: '',
    redirectTo: 'vknowledge',
    pathMatch: 'full'
  }
];