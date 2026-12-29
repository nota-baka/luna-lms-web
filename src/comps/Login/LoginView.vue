<script setup lang="ts">
import { ref } from 'vue'
import { AuthLogin } from '@/api'
import Cookies from 'js-cookie'
import { useRouter } from 'vue-router'
import { ApiError } from '@/types/infer/errs'
import type { Account } from '@/types/infer/entities'
import type { RequestAuthLogin } from '@/types/infer/req'

const router = useRouter()

const account = ref<Account | undefined>(undefined)

const email = ref('')
const password = ref('')

const isSubmitting = ref(false)

async function tryLogin() {
  isSubmitting.value = true
  if (email.value === '') {
    // TODO: replace with proper error message
    alert('Email address field is empty')
    return
  }
  if (password.value === '') {
    // TODO: replace with proper error message
    alert('Password field is empty')
    return
  }
  const payload: RequestAuthLogin = {
    email: email.value,
    password: password.value,
  }
  try {
    const data = await AuthLogin(payload)
    account.value = {
      id: data.id,
      role: data.role,
      name: data.name,
      email: payload.email,
    }
    Cookies.set('id', account.value.id)
    Cookies.set('email', account.value.email)
    Cookies.set('name', account.value.name)
    Cookies.set('role', account.value.role)

    if (account.value.role === 'administrator') {
      router.push('/admin')
    } else {
      router.push('/')
    }
  } catch (err) {
    if (err instanceof ApiError) {
      alert(err.message)
    } else {
      alert('Unknown error')
      console.log(err)
    }
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="form-center">
    <form @submit.prevent="tryLogin">
      <div id="welcome">Login into account</div>
      <label for="email-input">Email Address:</label>
      <input name="email-input" placeholder="your email" type="email" required v-model="email" />
      <label for="password-input">Password:</label>
      <input
        name="password-input"
        placeholder="your password"
        type="password"
        required
        v-model="password"
      />
      <button id="login-button" type="submit" :disabled="isSubmitting">
        {{ isSubmitting ? 'Loginning...' : 'Login' }}
      </button>
    </form>
  </div>
</template>

<style scoped>
.form-center {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  box-sizing: border-box;
}
form {
  display: grid;
  grid-template-columns: auto auto;
  gap: 1rem;
  max-width: fit-content;
  padding: 1rem;
  background-color: var(--color-bg-dimmed);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--border-radius);
}
form * {
  font-size: 1rem;
}
form #welcome {
  grid-column: span 2;
  text-align: center;
  padding: 1rem;
  color: var(--color-bg);
  background-color: var(--color-text);
  border-radius: var(--border-radius);
  font-size: 2rem;
}
form label {
  color: var(--color-text);
}
form input {
  color: var(--color-text);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--border-radius);
}
#login-button {
  grid-column: span 2;
  background-color: var(--color-bg);
  color: var(--color-text);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--border-radius);
  font-weight: bold;
}
</style>
