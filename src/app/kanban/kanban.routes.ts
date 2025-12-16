import { Routes } from '@angular/router';
import { provideState } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { TaskFacade } from './store/task.facade';
import { TaskEffects, taskReducer } from './store';


export const kanbanRoutes: Routes = [
  {
    path: '',
    providers: [
      TaskFacade,
      provideState({ name: 'kanban', reducer: taskReducer }),
      provideEffects([TaskEffects])
    ],
    loadComponent: () =>
      import('./components/board/board.component').then(m => m.BoardComponent),
  }
];