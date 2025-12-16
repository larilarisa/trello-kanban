import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatCardModule } from '@angular/material/card';
import { Task, TaskStatus } from '../../models/kanban.model';

import { TaskComponent } from '../task/task.component';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule, TaskComponent, MatFormFieldModule, MatInputModule, MatButtonModule, MatListModule, MatCardModule],
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss']
})
export class CardComponent {

    @Input() taskItems: Task[] | null = null;
    @Input() cardTitle: string = '';
    
    // Emit only the task id when a delete is requested
    @Output() deleteItem = new EventEmitter<string>();
    @Output() updateItemStatus = new EventEmitter<Task>();

    deleteTask(id: string): void {
      this.deleteItem.emit(id);
    }

    updateStatus(task: Task): void {
      this.updateItemStatus.emit(task);
    }
}
