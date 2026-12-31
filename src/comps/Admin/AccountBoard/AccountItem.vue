<script setup lang="ts">
import { computed, ref } from 'vue'
import Cookies from 'js-cookie'

const props = defineProps<{
  id: string
  role: string
  name: string
  email: string
  isDeleted: boolean
}>()

const emit = defineEmits<{
  (e: 'save', id: string, role: string, name: string, email: string): void
  (e: 'restore', id: string): void
  (e: 'delete', id: string): void
}>()

const name = ref<string>(props.name)
const email = ref<string>(props.email)
const role = ref<string>(props.role)

const isNameChanged = computed<boolean>(() => props.name !== name.value)
const isEmailChanged = computed<boolean>(() => props.email !== email.value)
const isRoleChanged = computed<boolean>(() => props.role !== role.value)
const isNameEmpty = computed<boolean>(() => name.value === '')
const isEmailEmpty = computed<boolean>(() => email.value === '')
const isSavable = computed<boolean>(
  () =>
    (isNameChanged.value || isEmailChanged.value || isRoleChanged.value) &&
    !isNameEmpty.value &&
    !isEmailEmpty.value,
)

const isMenuOpen = ref<boolean>(false)

const isActor = computed<boolean>(() => Cookies.get('id') === props.id)
const isActorAdmin = computed<boolean>(() => Cookies.get('role') === 'administrator')

function discard() {
  isMenuOpen.value = false
  name.value = props.name
  email.value = props.email
  role.value = props.role
}

function save() {
  isMenuOpen.value = false
  emit(
    'save',
    props.id,
    role.value !== props.role ? role.value : '',
    name.value !== props.name ? name.value : '',
    email.value !== props.email ? email.value : '',
  )
}
</script>

<template>
  <form @submit.prevent="save" :class="{ 'is-deleted': props.isDeleted }">
    <dl>
      <div>
        <dt>Name</dt>
        <dd>
          <span v-if="!isMenuOpen">{{ props.name }}</span>
          <input
            type="text"
            :class="{ 'is-empty': isNameEmpty, 'is-changed': !isNameEmpty && isNameChanged }"
            v-if="isMenuOpen"
            v-model="name"
          />
        </dd>
      </div>
      <div>
        <dt>Email</dt>
        <dd>
          <span v-if="!isMenuOpen">{{ props.email }}</span>
          <input
            type="email"
            :class="{ 'is-empty': isEmailEmpty, 'is-changed': !isEmailEmpty && isEmailChanged }"
            v-if="isMenuOpen"
            v-model="email"
          />
        </dd>
      </div>
      <div>
        <dt>Role</dt>
        <dd>
          <span v-if="!isMenuOpen">{{ props.role }}</span>
          <div v-if="isMenuOpen">
            <select :class="{ 'is-changed': isRoleChanged }" v-model="role">
              <option disabled>admin</option>
              <option :disabled="isActorAdmin">moderator</option>
              <option>course_manager</option>
              <option>student</option>
            </select>
          </div>
        </dd>
      </div>
      <div></div>
    </dl>
    <section class="control" v-if="!isActor">
      <button @click="isMenuOpen = !isMenuOpen" v-if="!isMenuOpen">Edit</button>
      <button type="submit" :disabled="!isSavable" v-if="isMenuOpen">Save</button>
      <button @click="discard" v-if="isMenuOpen">Discard</button>
      <button @click="emit('restore', props.id)" v-if="props.isDeleted">Restore</button>
      <button @click="emit('delete', props.id)" v-if="!props.isDeleted && !isMenuOpen">
        Delete
      </button>
    </section>
  </form>
</template>

<style lang="css" scoped>
form {
  background-color: var(--color-bg);
  padding: 0.5rem;
  color: var(--color-text);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--border-radius);
  box-shadow: var(--shadow-size) var(--shadow-size) var(--shadow-color);
  display: flex;
  flex-direction: row;
  gap: 1rem;
}

form.is-deleted {
  background-color: grey;
}

dl {
  flex: 1 1 auto;
  min-width: 0;
  display: grid;
  grid-template-columns: minmax(12rem, auto) minmax(12rem, auto) minmax(12rem, auto) 1fr;
  gap: 0.5rem;
  background-color: var(--color-text);
  color: var(--color-bg);
  margin: 0;
  padding: 0.5rem;
  border-radius: var(--border-radius);
}

dl div {
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  text-align: center;
}

dt {
  font-weight: bold;
}

dd {
  margin: 0;
}

input,
select {
  background-color: var(--color-bg);
  border-radius: var(--border-radius);
  color: var(--color-text);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--border-radius);
}

.is-empty {
  border-color: red;
}

.is-changed {
  border-color: var(--color-accent);
}

.control {
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  width: 6rem;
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
