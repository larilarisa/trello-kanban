export const TaskStatus = {
  TODO: 'to-do',
  IN_PROGRESS: 'in-progress',
  DONE: 'done',
} as const;

export type TaskStatus = typeof TaskStatus[keyof typeof TaskStatus];

export const TaskPriority = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
} as const;

export type TaskPriority = typeof TaskPriority[keyof typeof TaskPriority];


export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  priority: TaskPriority;
  loadingPriority: boolean;
  errorPriority?: string;
}
