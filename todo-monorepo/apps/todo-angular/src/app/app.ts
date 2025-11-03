import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { todoStore } from '@todo-monorepo/shared-data-access';
import type { Todo, TodoFilter } from '@todo-monorepo/shared-types';

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit, OnDestroy {
  todos: Todo[] = [];
  filter: TodoFilter = 'all';
  newTodoTitle = '';
  private unsubscribe?: () => void;

  ngOnInit(): void {
    this.todos = todoStore.getTodos();
    
    this.unsubscribe = todoStore.subscribe(() => {
      this.todos = todoStore.getTodos();
    });
  }

  ngOnDestroy(): void {
    if (this.unsubscribe) {
      this.unsubscribe();
    }
  }

  get filteredTodos(): Todo[] {
    if (this.filter === 'active') return this.todos.filter((t) => !t.completed);
    if (this.filter === 'completed') return this.todos.filter((t) => t.completed);
    return this.todos;
  }

  get activeCount(): number {
    return this.todos.filter((t) => !t.completed).length;
  }

  get completedCount(): number {
    return this.todos.length - this.activeCount;
  }

  addTodo(): void {
    if (this.newTodoTitle.trim()) {
      todoStore.addTodo({ title: this.newTodoTitle, completed: false });
      this.newTodoTitle = '';
    }
  }

  toggleTodo(id: string): void {
    todoStore.toggleTodo(id);
  }

  deleteTodo(id: string): void {
    todoStore.deleteTodo(id);
  }

  clearCompleted(): void {
    todoStore.clearCompleted();
  }

  setFilter(filter: TodoFilter): void {
    this.filter = filter;
  }
}
