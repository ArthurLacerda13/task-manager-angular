import { Component, inject, signal, computed } from '@angular/core';
import { TaskService } from './services/task'; // Import do serviço
import { TaskHeaderComponent } from './components/task-header/task-header';
import { TaskInputComponent } from './components/task-input/task-input';
import { TaskItemComponent } from './components/task-item/task-item';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    TaskHeaderComponent, 
    TaskInputComponent, 
    TaskItemComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  // Requisito: Injeção de Dependência para o @for no HTML
  public taskService = inject(TaskService);
  // computed filters (return arrays of Task) for each Kanban column
  todoTasks = computed(() => this.taskService.tasks().filter(t => t.status === 'todo'));
  doingTasks = computed(() => this.taskService.tasks().filter(t => t.status === 'doing'));
  doneTasks = computed(() => this.taskService.tasks().filter(t => t.status === 'done'));
  onDrop(e: DragEvent, status: 'todo' | 'doing' | 'done') {
    e.preventDefault();
    const id = e.dataTransfer?.getData('text/plain');
    if (!id) return;
    this.taskService.moveTaskTo(id, status);
  }
}