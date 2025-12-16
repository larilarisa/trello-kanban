import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Task } from '../models/kanban.model';
import * as TaskActions from './task.actions';
import * as TaskSelectors from './task.selectors';

@Injectable()
export class TaskFacade {

    private store = inject(Store);

    readonly tasks$ = this.store.select(TaskSelectors.selectAllTasks);
    readonly completed$ = this.store.select(TaskSelectors.selectCompletedCount);


    loadTasks() { this.store.dispatch(TaskActions.loadTasks()); }
    addTask(task: Task) { this.store.dispatch(TaskActions.addTask({ task })); }
    updateTask(id: string, changes: Partial<Task>) { this.store.dispatch(TaskActions.updateTask({ id, changes })); }
    updateTaskStatus(id: string, changes: Partial<Task>) { this.store.dispatch(TaskActions.updateTaskStatus({ id, changes })); }
    deleteTask(id: string) { this.store.dispatch(TaskActions.deleteTask({ id })); }

  
}
