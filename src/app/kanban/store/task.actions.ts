import { createAction, props } from '@ngrx/store';
import { Task } from '../models/kanban.model';

export const loadTasks = createAction('[Kanban] Load Tasks');
export const loadTasksSuccess = createAction('[Kanban] Load Tasks Success', props<{ tasks: Task[] }>());
export const addTask = createAction('[Kanban] Add Task', props<{ task: Task }>());
export const updateTask = createAction('[Kanban] Update Task', props<{ id: string; changes: Partial<Task> }>());
export const updateTaskStatus = createAction('[Kanban] Update Task Status', props<{ id: string; changes: Partial<Task> }>());
export const deleteTask = createAction('[Kanban] Delete Task', props<{ id: string }>());