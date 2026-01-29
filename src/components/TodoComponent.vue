<script setup lang="ts">
import type Todo from '@/models/Todo'

const props = defineProps<{
  todo: Todo
}>()

const emit = defineEmits<{
  (e: 'update', todo: Todo): void
  (e: 'delete', id: number): void
}>()

function toggleDone() {
  emit('update', { ...props.todo, done: !props.todo.done })
}

function startEdit() {
  emit('update', { ...props.todo, editing: true })
}

function stopEdit() {
  emit('update', { ...props.todo, editing: false })
}
</script>

<template>
  <li class="todo-item">
    <input type="checkbox" :checked="props.todo.done" @change="toggleDone" />

    <span
      class="todo-content"
      v-if="!props.todo.editing"
      :class="{ done: props.todo.done }"
      @dblclick="startEdit"
    >
      {{ props.todo.title }}
    </span>

    <input
      v-else
      class="todo-content"
      :value="props.todo.title"
      @input="emit('update', { ...props.todo, title: ($event.target as HTMLInputElement).value })"
      @blur="stopEdit"
      @keyup.enter="stopEdit"
    />

    <button class="delete-btn" @click="emit('delete', props.todo.id)">❌</button>
  </li>
</template>

<style scoped>
.todo-item {
  display: flex;
  align-items: center;
  padding: 10px 12px;
  border-bottom: 1px solid #f0f0f0;
}

.todo-item:hover {
  background: #f9f9f9;
}

.todo-content {
  flex: 1;
  min-width: 0;
  margin-left: 10px;
  font-size: 15px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.todo-content.done {
  text-decoration: line-through;
  color: #aaa;
}

.todo-content input {
  width: 100%;
  padding: 6px;
  border-radius: 6px;
  border: 1px solid #ccc;
  box-sizing: border-box;
}

.delete-btn {
  margin-left: 10px;
  background: transparent;
  border: none;
  cursor: pointer;
  font-size: 16px;
}
</style>
