import { ActionReducerMap, MetaReducer } from '@ngrx/store';
import * as fromTasks from '../store/task.reducer';

export interface AppState {
  tasks: fromTasks.TaskState;
}

export const reducers: ActionReducerMap<AppState> = {
  tasks: fromTasks.taskReducer
};

// meta-reducer pentru persist (localStorage) - simplu exemplu
export function localStorageMetaReducer(reducer: any): any {
  return function(state: any, action: any) {
    const nextState = reducer(state, action);
    try {
      localStorage.setItem('app_state', JSON.stringify(nextState));
    } catch {}
    return nextState;
  }
}

// export const metaReducers: MetaReducer<AppState>[] = !environment.production ? [localStorageMetaReducer] : [localStorageMetaReducer];
