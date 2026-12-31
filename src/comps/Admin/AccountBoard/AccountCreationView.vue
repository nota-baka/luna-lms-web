<script setup lang="ts">
import { computed, ref } from 'vue'
import Cookies from 'js-cookie'

const props = defineProps<{
  isSubmitting: boolean
}>()

const emit = defineEmits<{
  (e: 'create', role: string, name: string, email: string, passowrd: string): void
}>()

const role = ref<string>('student')
const name = ref<string>('')
const email = ref<string>('')
const password = ref<string>('')

const isActorAdmin = computed<boolean>(() => Cookies.get('role') === 'administrator')

function create() {
  emit('create', role.value, name.value, email.value, password.value)
}
</script>

<template>
  <form @submit.prevent="create">
    <h2>Create Account</h2>
    <label for="role">Role:</label>
    <select name="role" v-model="role">
      <option value="student">Student</option>
      <option value="course_manager">Course manager</option>
      <option value="moderator" v-if="isActorAdmin">Moderator</option>
    </select>
    <label for="name">Name: </label>
    <input name="name" placeholder="John Doe" type="text" v-model="name" />
    <label for="email">Email: </label>
    <input name="email" placeholder="account@example.com" type="email" v-model="email" />
    <label for="password">Password</label>
    <input name="password" placeholder="12345678" type="password" v-model="password" />
    <button type="reset" :disabled="props.isSubmitting">Clear</button>
    <button type="submit" :disabled="props.isSubmitting">Create Account</button>
  </form>
</template>

<style lang="css" scoped>
form {
  display: grid;
  grid-template-columns: auto auto;
  gap: 1rem;
  max-width: fit-content;
  padding: 1rem;
  background-color: var(--color-bg-dimmed);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--border-radius);
  color: var(--color-text);
}

h2 {
  margin: 0;
  padding: 0;
  text-align: center;
  color: var(--color-text);
  grid-column: span 2;
}

label {
  font-weight: bold;
}

input,
select {
  background-color: var(--color-bg);
  border-radius: var(--border-radius);
  color: var(--color-text);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--border-radius);
}

button {
  background-color: var(--color-bg);
  color: var(--color-text);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--border-radius);
  font-weight: bold;
}

button:hover {
  background-color: var(--color-text);
  color: var(--color-bg);
}

button:disabled {
  background-color: var(--color-text);
  color: var(--color-bg);
}
</style>
