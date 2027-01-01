<script setup lang="ts">
import { AuthLogin } from '@/api'
import type { Account } from '@/types/infer/entities'
import { ApiError } from '@/types/infer/errs'
import type { RequestAuthLogin } from '@/types/infer/req'
import Cookies from 'js-cookie'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const email = ref('')
const password = ref('')

const isSubmitting = ref(false)

async function tryLogin() {
  isSubmitting.value = true
  if (email.value === '') {
    alert('Email address field is empty')
    return
  }
  if (password.value === '') {
    alert('Password field is empty')
    return
  }
  const payload: RequestAuthLogin = {
    email: email.value,
    password: password.value,
  }
  try {
    const data = await AuthLogin(payload)

    const account: Account = {
      id: data.id,
      role: data.role,
      name: data.name,
      email: payload.email,
    }
    Cookies.set('id', account.id)
    Cookies.set('email', account.email)
    Cookies.set('name', account.name)
    Cookies.set('role', account.role)

    if (account.role === 'administrator') {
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
    <form class="form-two-col item-cont" @submit.prevent="tryLogin">
      <h1>Login into account</h1>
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
      <button class="login-button" type="submit" :disabled="isSubmitting">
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

form * {
  font-size: 1rem;
}

h1,
.login-button {
  grid-column: span 2;
}

h1 {
  font-size: 2rem;
}
</style>
