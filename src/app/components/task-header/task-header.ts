import { Component, inject } from '@angular/core';
import { TaskService } from '../../services/task'; // Verifique se o caminho está correto para o seu arquivo task.ts

@Component({
  selector: 'app-task-header',
  standalone: true,
  templateUrl: './task-header.html'
})
export class TaskHeaderComponent {
  public taskService = inject(TaskService);
}