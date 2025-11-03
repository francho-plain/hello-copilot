import type { Todo, TodoInput } from '@todo-monorepo/shared-types';

export class TodoStore {
  private todos: Todo[] = [];
  private listeners: Set<() => void> = new Set();

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify(): void {
    this.listeners.forEach((listener) => listener());
  }

  getTodos(): Todo[] {
    return [...this.todos];
  }

  addTodo(input: TodoInput): Todo {
    const todo: Todo = {
      id: crypto.randomUUID(),
      title: input.title,
      completed: input.completed,
      createdAt: new Date(),
    };
    this.todos.push(todo);
    this.notify();
    return todo;
  }

  toggleTodo(id: string): void {
    const todo = this.todos.find((t) => t.id === id);
    if (todo) {
      todo.completed = !todo.completed;
      this.notify();
    }
  }

  deleteTodo(id: string): void {
    this.todos = this.todos.filter((t) => t.id !== id);
    this.notify();
  }

  clearCompleted(): void {
    this.todos = this.todos.filter((t) => !t.completed);
    this.notify();
  }
}

export const todoStore = new TodoStore();
