<script setup lang="ts"></script>

<template>
  <div class="form-center">
    <form>
      <div id="welcome">Login into account</div>
      <label for="email-input">Email Address:</label>
      <input name="email-input" />
      <label for="password-input">Password:</label>
      <input name="password-input" />
      <button id="login-button">Login</button>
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
