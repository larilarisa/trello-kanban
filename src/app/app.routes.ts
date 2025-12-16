import { Routes } from '@angular/router';
import { kanbanRoutes } from './kanban/kanban.routes';

export const routes: Routes = [
      { path: '', redirectTo: 'kanban', pathMatch: 'full' },

  {
    path: 'kanban',
    children: kanbanRoutes
  },

  // fallback
  { path: '**', redirectTo: 'kanban' }
];
