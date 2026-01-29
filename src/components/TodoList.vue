<script setup lang="ts">
import { ref, computed } from 'vue'
import Todo from '../models/Todo'
import TodoComponent from './TodoComponent.vue'

const todos = ref([] as Todo[])
const newTodoTitle = ref('')
const filter = ref('all')

function addTodo() {
  if (newTodoTitle.value.trim() === '') return

  todos.value.push(new Todo(newTodoTitle.value))
  newTodoTitle.value = ''
}

function deleteTodo(id: number) {
  todos.value = todos.value.filter((t) => t.id !== id)
}

function updateTodo(updatedTodo: Todo) {
  const todoIndex = todos.value.findIndex((t) => t.id == updatedTodo.id)
  console.log(todoIndex)
  todos.value[todoIndex] = updatedTodo
}

function clearAll() {
  todos.value = []
}

function clearCompleted() {
  todos.value = todos.value.filter((t) => !t.done)
}

const filteredTodos = computed(() => {
  if (filter.value === 'todo') {
    return todos.value.filter((t) => !t.done)
  }
  if (filter.value === 'done') {
    return todos.value.filter((t) => t.done)
  }
  return todos.value
})

const remainingTodos = computed(() => {
  return todos.value.filter((t) => !t.done).length
})
</script>

<template>
  <div class="todo-app">
    <h1>Todos</h1>

    <div class="todo-input">
      <input v-model="newTodoTitle" placeholder="Nouvelle tâche..." @keyup.enter="addTodo" />
      <button @click="addTodo">Ajouter</button>
    </div>
    <div class="filters">
      <button :class="{ active: filter === 'all' }" @click="filter = 'all'">Toutes</button>
      <button :class="{ active: filter === 'todo' }" @click="filter = 'todo'">À faire</button>
      <button :class="{ active: filter === 'done' }" @click="filter = 'done'">Faites</button>
    </div>
    <ul>
      <TodoComponent
        v-for="todo in filteredTodos"
        :key="todo.id"
        :todo="todo"
        @delete="deleteTodo"
        @update="updateTodo"
      />
    </ul>
    <footer v-if="todos.length > 0">
      <span>{{ remainingTodos }} tâche(s) à faire</span>
      <div>
        <button @click="clearCompleted">Supprimer terminées</button>
        <button @click="clearAll">Tout supprimer</button>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.todo-app {
  width: 400px;
  border-radius: 14px;
  padding: 20px 25px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
}

.todo-app h1 {
  text-align: center;
  margin-bottom: 20px;
  color: #333;
}

.todo-input {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

.todo-input input {
  flex: 1;
  padding: 10px 15px;
  border-radius: 10px;
  border: 1px solid #ddd;
  font-size: 14px;
}

.todo-input input:focus {
  outline: none;
  border-color: #42b883;
}

.todo-input button {
  padding: 10px 15px;
  border: none;
  background: #42b883;
  color: white;
  border-radius: 10px;
  cursor: pointer;
  transition: 0.2s;
}

.todo-input button:hover {
  background: #369b6e;
}

.filters {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-bottom: 15px;
}

.filters button {
  padding: 6px 14px;
  border-radius: 20px;
  border: none;
  background: #eee;
  cursor: pointer;
  font-size: 14px;
}

.filters button.active {
  background: #42b883;
  color: white;
}

ul {
  padding: 0;
  margin: 0;
}

li {
  display: flex;
  align-items: center;
  padding: 10px 12px;
  border-bottom: 1px solid #f0f0f0;
  transition: 0.2s;
}

li:hover {
  background: #f9f9f9;
}

li span {
  flex: 1;
  margin-left: 10px;
  font-size: 14px;
  cursor: pointer;
}

li span[style*='line-through'] {
  color: #aaa;
}

li button {
  margin-left: auto;
  background: transparent;
  border: none;
  cursor: pointer;
  font-size: 16px;
}

footer {
  margin-top: 15px;
  padding-top: 10px;
  border-top: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

footer span {
  font-size: 13px;
  color: #555;
}

footer button {
  border: none;
  background: #ff6b6b;
  color: white;
  padding: 6px 10px;
  border-radius: 6px;
  cursor: pointer;
  margin-left: 5px;
  font-size: 12px;
}

footer button:hover {
  background: #e55353;
}
</style>
