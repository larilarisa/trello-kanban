import { createFeatureSelector, createSelector } from '@ngrx/store';
import * as fromTask from './task.reducer';
import { TaskStatus } from '../models/kanban.model';

export const selectTaskState = createFeatureSelector<fromTask.TaskState>('kanban');

export const selectAllTasks = createSelector(selectTaskState, state => state ? fromTask.selectAll(state) : []);
export const selectTaskEntities = createSelector(selectTaskState, state => state ? fromTask.selectEntities(state) : {} as Record<string, fromTask.TaskState>);
export const selectTasksCount = createSelector(selectTaskState, state => state ? state.ids.length : 0);
export const selectCompletedCount = createSelector(selectAllTasks, tasks => (tasks || []).filter(t => t.status === TaskStatus.DONE).length);
