<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { todoStore } from '@todo-monorepo/shared-data-access';
import type { Todo, TodoFilter } from '@todo-monorepo/shared-types';

const todos = ref<Todo[]>([]);
const filter = ref<TodoFilter>('all');
const newTodoTitle = ref('');

let unsubscribe: (() => void) | null = null;

onMounted(() => {
  todos.value = todoStore.getTodos();
  
  unsubscribe = todoStore.subscribe(() => {
    todos.value = todoStore.getTodos();
  });
});

onUnmounted(() => {
  if (unsubscribe) unsubscribe();
});

const filteredTodos = computed(() => {
  if (filter.value === 'active') return todos.value.filter((t) => !t.completed);
  if (filter.value === 'completed') return todos.value.filter((t) => t.completed);
  return todos.value;
});

const activeCount = computed(() => todos.value.filter((t) => !t.completed).length);
const completedCount = computed(() => todos.value.length - activeCount.value);

const handleAddTodo = () => {
  if (newTodoTitle.value.trim()) {
    todoStore.addTodo({ title: newTodoTitle.value, completed: false });
    newTodoTitle.value = '';
  }
};
</script>

<template>
  <div class="container">
    <h1>Todo List - Vue 3</h1>
    
    <form @submit.prevent="handleAddTodo" class="form">
      <input
        v-model="newTodoTitle"
        type="text"
        placeholder="What needs to be done?"
        class="input"
      />
      <button type="submit" class="button">Add</button>
    </form>

    <div class="filters">
      <button
        :class="{ active: filter === 'all' }"
        @click="filter = 'all'"
      >
        All ({{ todos.length }})
      </button>
      <button
        :class="{ active: filter === 'active' }"
        @click="filter = 'active'"
      >
        Active ({{ activeCount }})
      </button>
      <button
        :class="{ active: filter === 'completed' }"
        @click="filter = 'completed'"
      >
        Completed ({{ completedCount }})
      </button>
    </div>

    <ul class="todo-list">
      <li v-for="todo in filteredTodos" :key="todo.id" class="todo-item">
        <input
          type="checkbox"
          :checked="todo.completed"
          @change="todoStore.toggleTodo(todo.id)"
          class="checkbox"
        />
        <span :class="{ completed: todo.completed }">
          {{ todo.title }}
        </span>
        <button
          @click="todoStore.deleteTodo(todo.id)"
          class="delete-button"
        >
          ×
        </button>
      </li>
    </ul>

    <button
      v-if="completedCount > 0"
      @click="todoStore.clearCompleted()"
      class="clear-button"
    >
      Clear Completed
    </button>
  </div>
</template>

<style scoped>
.container {
  max-width: 600px;
  margin: 2rem auto;
  padding: 2rem;
  font-family: system-ui, -apple-system, sans-serif;
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 2rem;
}

.form {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.input {
  flex: 1;
  padding: 0.75rem;
  border: 2px solid #e0e0e0;
  border-radius: 4px;
  font-size: 1rem;
}

.input:focus {
  outline: none;
  border-color: #42b883;
}

.button {
  padding: 0.75rem 1.5rem;
  background: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
}

.button:hover {
  background: #35495e;
}

.filters {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  justify-content: center;
}

.filters button {
  padding: 0.5rem 1rem;
  background: #f5f5f5;
  border: 1px solid #ddd;
  border-radius: 4px;
  cursor: pointer;
}

.filters button.active {
  background: #42b883;
  color: white;
  border-color: #42b883;
}

.todo-list {
  list-style: none;
  padding: 0;
  margin: 0 0 1.5rem 0;
}

.todo-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  margin-bottom: 0.5rem;
}

.todo-item:hover {
  background: #f9f9f9;
}

.checkbox {
  width: 1.25rem;
  height: 1.25rem;
  cursor: pointer;
}

.todo-item span {
  flex: 1;
  font-size: 1rem;
}

.completed {
  text-decoration: line-through;
  color: #999;
}

.delete-button {
  background: #ff4757;
  color: white;
  border: none;
  border-radius: 4px;
  width: 2rem;
  height: 2rem;
  font-size: 1.5rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
}

.delete-button:hover {
  background: #ee5a6f;
}

.clear-button {
  width: 100%;
  padding: 0.75rem;
  background: #ff6b6b;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
}

.clear-button:hover {
  background: #ff5252;
}
</style>
