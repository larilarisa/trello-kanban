import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { map } from 'rxjs/operators';
import { Task, TaskPriority, TaskStatus } from '../../models/kanban.model';
import { TaskFacade } from '../../store/task.facade';
import { TaskComponent } from '../task/task.component';
import { CardComponent } from '../card/card.component';

import { CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-board',
  standalone: true,
  imports: [CommonModule, TaskComponent, CardComponent, MatFormFieldModule, MatInputModule, MatButtonModule, MatListModule, MatIconModule, MatCardModule],
  templateUrl: './board.component.html',
  styleUrls: ['./board.component.scss']
})
export class BoardComponent implements OnInit {

    private facade = inject(TaskFacade);
    readonly tasks$ = this.facade.tasks$;

    // Derived streams grouped by status
    readonly todo$ = this.tasks$.pipe(map(tasks => tasks.filter(t => t.status === TaskStatus.TODO)));
    readonly inProgress$ = this.tasks$.pipe(map(tasks => tasks.filter(t => t.status === TaskStatus.IN_PROGRESS)));
    readonly done$ = this.tasks$.pipe(map(tasks => tasks.filter(t => t.status === TaskStatus.DONE)));

    // Local signal to hold the new todo title being typed
    newTitle = signal('');

    ngOnInit(): void {
      // Load tasks from localStorage via the effect
      this.facade.loadTasks();
      
    }

    updateStatus(task: Task) {
      // update status using onTaskDropped logic
      this.facade.updateTaskStatus(task.id, { status: task.status });
    }

    //   onTaskDropped(
    //     event: CdkDragDrop<Task[]>,
    //     targetStatus: TaskStatus
    //   ): void {

    //     const task = event.item.data as Task;

    //     // SAME COLUMN → reorder
    //     if (event.previousContainer === event.container) {
    //       moveItemInArray(
    //         event.container.data,
    //         event.previousIndex,
    //         event.currentIndex
    //       );
    //       return;
    //     }
    //     // DIFFERENT COLUMN → transfer
    //     task.status = targetStatus;

    //     this.facade.updateTaskStatus(task.id, { status: targetStatus  });
    // }

    addTask() {
      const title = this.newTitle();
      if (!title || !title.trim()) return;
      const task: Task = {
        id: Date.now().toString(),
        title: title.trim(),
        status: TaskStatus.TODO,
        priority: TaskPriority.MEDIUM,
        loadingPriority: false,
        errorPriority: undefined
      };
      this.facade.addTask(task);
      this.newTitle.set('');
    }

    deleteTask(id: string) {
      this.facade.deleteTask(id);
    }
}
