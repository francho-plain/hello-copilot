import { useState, useEffect } from 'react';
import { todoStore } from '@todo-monorepo/shared-data-access';
import type { Todo, TodoFilter } from '@todo-monorepo/shared-types';
import styles from './app.module.css';

export function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<TodoFilter>('all');
  const [newTodoTitle, setNewTodoTitle] = useState('');

  useEffect(() => {
    setTodos(todoStore.getTodos());
    
    const unsubscribe = todoStore.subscribe(() => {
      setTodos(todoStore.getTodos());
    });

    return unsubscribe;
  }, []);

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTodoTitle.trim()) {
      todoStore.addTodo({ title: newTodoTitle, completed: false });
      setNewTodoTitle('');
    }
  };

  const activeCount = todos.filter((t) => !t.completed).length;

  return (
    <div className={styles.container}>
      <h1>Todo List - React</h1>
      
      <form onSubmit={handleAddTodo} className={styles.form}>
        <input
          type="text"
          value={newTodoTitle}
          onChange={(e) => setNewTodoTitle(e.target.value)}
          placeholder="What needs to be done?"
          className={styles.input}
        />
        <button type="submit" className={styles.button}>
          Add
        </button>
      </form>

      <div className={styles.filters}>
        <button
          className={filter === 'all' ? styles.active : ''}
          onClick={() => setFilter('all')}
        >
          All ({todos.length})
        </button>
        <button
          className={filter === 'active' ? styles.active : ''}
          onClick={() => setFilter('active')}
        >
          Active ({activeCount})
        </button>
        <button
          className={filter === 'completed' ? styles.active : ''}
          onClick={() => setFilter('completed')}
        >
          Completed ({todos.length - activeCount})
        </button>
      </div>

      <ul className={styles.todoList}>
        {filteredTodos.map((todo) => (
          <li key={todo.id} className={styles.todoItem}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => todoStore.toggleTodo(todo.id)}
              className={styles.checkbox}
            />
            <span className={todo.completed ? styles.completed : ''}>
              {todo.title}
            </span>
            <button
              onClick={() => todoStore.deleteTodo(todo.id)}
              className={styles.deleteButton}
            >
              ×
            </button>
          </li>
        ))}
      </ul>

      {todos.some((t) => t.completed) && (
        <button
          onClick={() => todoStore.clearCompleted()}
          className={styles.clearButton}
        >
          Clear Completed
        </button>
      )}
    </div>
  );
}

export default App;
