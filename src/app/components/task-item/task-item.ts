import { Component, Input, inject } from '@angular/core';
import { TaskService, Task } from '../../services/task';

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [],
  templateUrl: './task-item.html',
  styleUrls: ['./task-item.css'],
})
export class TaskItemComponent {
  @Input() task!: Task;
  public service = inject(TaskService);
  onDragStart(e: DragEvent) {
    if (!e.dataTransfer) return;
    e.dataTransfer.setData('text/plain', this.task.id);
    const el = e.currentTarget as HTMLElement | null;
    if (el) el.classList.add('opacity-70');
  }
  onDragEnd(e: DragEvent) {
    const el = e.currentTarget as HTMLElement | null;
    if (el) el.classList.remove('opacity-70');
  }
}
