import { createReducer, on } from '@ngrx/store';
import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import * as TaskActions from './task.actions';
import { Task } from '../models/kanban.model';

export interface TaskState extends EntityState<Task> {
  loaded: boolean;
  loading: boolean;
}

export const adapter: EntityAdapter<Task> = createEntityAdapter<Task>({
  selectId: task => task.id,
  sortComparer: false
});

export const initialState: TaskState = adapter.getInitialState({
  loaded: false,
  loading: false
});

export const taskReducer = createReducer(
  initialState,
  on(TaskActions.loadTasks, state => ({ ...state, loading: true })),
  on(TaskActions.loadTasksSuccess, (state, { tasks }) => adapter.setAll(tasks, { ...state, loaded: true, loading: false })),
  on(TaskActions.addTask, (state, { task }) => adapter.addOne(task, state)),
  on(TaskActions.updateTask, (state, { id, changes }) => adapter.updateOne({ id, changes }, state)),
  on(TaskActions.updateTaskStatus, (state, { id, changes }) => adapter.updateOne({ id, changes }, state)),
  on(TaskActions.deleteTask, (state, { id }) => adapter.removeOne(id, state))
);

export const { selectAll, selectEntities, selectIds, selectTotal } = adapter.getSelectors();
