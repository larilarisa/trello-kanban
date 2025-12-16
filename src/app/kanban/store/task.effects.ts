import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as TaskActions from './task.actions';
import { map, tap, withLatestFrom } from 'rxjs/operators';
import { Store } from '@ngrx/store';
import * as TaskSelectors from './task.selectors';

@Injectable()
export class TaskEffects {
  private store = inject(Store);
  private actions = inject(Actions);

  load$ = createEffect(() =>
    this.actions.pipe(
      ofType(TaskActions.loadTasks),
      map(() => {
        const raw = localStorage.getItem('tasks');
        const tasks = raw ? JSON.parse(raw) : [];
        return TaskActions.loadTasksSuccess({ tasks });
      })
    )
  , { dispatch: true });

  persist$ = createEffect(() =>
    this.actions.pipe(
      ofType(TaskActions.addTask, TaskActions.updateTask, TaskActions.updateTaskStatus, TaskActions.deleteTask),
      withLatestFrom(this.store.select(TaskSelectors.selectAllTasks)),
      tap(([action, tasks]) => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
      })
    ), { dispatch: false });

  // constructor not needed when using `inject()` for dependencies
  constructor() {}
}
