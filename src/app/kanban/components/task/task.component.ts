import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Task, TaskStatus } from '../../models/kanban.model';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [CommonModule, MatListModule, MatCheckboxModule, MatButtonModule, MatIconModule],
  templateUrl: './task.component.html'
  ,
  styleUrls: ['./task.component.scss']
})
export class TaskComponent implements OnInit {

  @Input() item: Task = {} as Task;
  @Output() deleteItem = new EventEmitter<string>();
  @Output() updateItemStatus = new EventEmitter<Task>();

  ngOnInit(): void {}

  // Cycle status: TODO -> IN_PROGRESS -> DONE -> TODO
  changeItemStatus(): void {
    // TODO DELETE THIS AND USE THE LOGIC FROM THE BOARD COMPONENT
    // THIS IS JUST A TEMPORARY SOLUTION TO MAKE IT WORK
    // ANY LOGIC SHOULD BE IN THE BOARD COMPONENT 
    // SO THIS WILL REMEIN A DUMB COMPONENT
    const current = this.item.status;
    let next: TaskStatus = TaskStatus.TODO;
    if (current === TaskStatus.TODO) next = TaskStatus.IN_PROGRESS;
    else if (current === TaskStatus.IN_PROGRESS) next = TaskStatus.DONE;
    else if (current === TaskStatus.DONE) next = TaskStatus.TODO;
    this.updateItemStatus.emit({ ...this.item, status: next });
  }

  deleteTask(id: string): void {
    this.deleteItem.emit(id);
  }

}
