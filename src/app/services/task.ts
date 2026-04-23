import { Injectable, signal, effect } from '@angular/core';

export interface Task {
  id: string;
  title: string;
  due: string;
  level: string;
  desc: string;
  status: 'todo' | 'doing' | 'done';
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  private STORAGE_KEY = 'app_task_manager_tasks_v1';

  // tasks stored as a signal; load initial value from localStorage when available
  tasks = signal<Task[]>(this.loadFromStorage());

  // persist tasks to localStorage whenever they change
  constructor() {
    effect(() => {
      const value = this.tasks();
      try {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(value));
      } catch (e) {
        // ignore storage errors
      }
    });
  }

  private loadFromStorage(): Task[] {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (!raw) return [
        { id: '1', title: 'Ler capítulo 3 de Algoritmos', due: '2026-04-25', level: 'high', desc: 'Priorizar exercícios 3.1-3.5', status: 'todo' },
        { id: '2', title: 'Resolver lista de TS', due: '2026-04-28', level: 'medium', desc: 'Atenção a generics', status: 'doing' }
      ];
      return JSON.parse(raw);
    } catch (e) {
      return [];
    }
  }

  // Lógica de cores do seu script.js original
  getProximityColor(dueISO: string): string {
    const today = new Date();
    const due = new Date(dueISO);
    const diff = Math.ceil((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    if (diff < 0) return 'bg-gray-500';
    if (diff <= 1) return 'bg-red-500';
    if (diff <= 3) return 'bg-orange-400';
    if (diff <= 7) return 'bg-yellow-300';
    return 'bg-green-400';
  }

  addTask(task: Omit<Task, 'id' | 'status'>) {
    const newTask: Task = { 
      ...task, 
      id: Math.random().toString(36).substring(2), 
      status: 'todo' 
    };
    this.tasks.update(all => [...all, newTask]);
  }

  moveTaskTo(id: string, status: Task['status']) {
    this.tasks.update(all => {
      const idx = all.findIndex(t => t.id === id);
      if (idx === -1) return all;
      const copy = [...all];
      copy[idx] = { ...copy[idx], status };
      return copy;
    });
  }

  deleteTask(id: string) {
    this.tasks.update(all => all.filter(t => t.id !== id));
  }

  // Editing support
  editing = signal<Task | null>(null);

  setEditing(task: Task | null) {
    this.editing.set(task);
  }

  updateTask(updated: Task) {
    this.tasks.update(all => all.map(t => t.id === updated.id ? { ...updated } : t));
    this.editing.set(null);
  }
}