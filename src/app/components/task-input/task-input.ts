import { Component, inject, signal, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-task-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './task-input.html'
})
export class TaskInputComponent {
  showModal = signal(false);
  title = signal('');
  due = signal('');
  level = signal('medium');
  desc = signal('');

  public taskService = inject(TaskService);

  constructor() {
    // quando o serviço define `editing`, preenche os campos e abre o modal
    effect(() => {
      const edit = this.taskService.editing();
      if (edit) {
        this.title.set(edit.title);
        this.due.set(edit.due);
        this.level.set(edit.level);
        this.desc.set(edit.desc || '');
        this.showModal.set(true);
      }
    });
  }

  save() {
    if (!this.title().trim() || !this.due()) return;
    const editing = this.taskService.editing();
    if (editing) {
      this.taskService.updateTask({ ...editing, title: this.title().trim(), due: this.due(), level: this.level(), desc: this.desc() });
    } else {
      this.taskService.addTask({ title: this.title().trim(), due: this.due(), level: this.level(), desc: this.desc() });
    }
    this.reset();
  }

  reset() {
    this.title.set('');
    this.due.set('');
    this.level.set('medium');
    this.desc.set('');
    this.showModal.set(false);
    this.taskService.setEditing(null);
  }
}