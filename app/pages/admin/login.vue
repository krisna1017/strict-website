<script setup lang="ts">
definePageMeta({
  layout: 'auth',
})

const email = ref('')
const password = ref('')

const loading = ref(false)
const errorMessage = ref('')

async function login() {
  loading.value = true
  errorMessage.value = ''

  try {
    await $fetch('/api/auth/login', {
      method: 'POST',

      body: {
        email: email.value,
        password: password.value,
      },
    })

    await navigateTo('/admin')
  } catch (error: any) {
    errorMessage.value = error?.data?.statusMessage || 'Invalid email or password'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="flex min-h-screen items-center justify-center px-4">
    <div class="w-full max-w-md">
      <div class="mb-8">
        <h1 class="text-3xl font-bold">Admin Login</h1>

        <p class="mt-2 text-gray-500">Login to STRICT Agency Dashboard</p>
      </div>

      <form class="space-y-5" @submit.prevent="login">
        <div>
          <label for="email" class="mb-2 block text-sm font-medium"> Email </label>

          <input
            id="email"
            v-model="email"
            type="email"
            autocomplete="email"
            required
            class="w-full rounded-lg border px-4 py-3 outline-none"
            placeholder="admin@strict.creative.agency.com"
          />
        </div>

        <div>
          <label for="password" class="mb-2 block text-sm font-medium"> Password </label>

          <input
            id="password"
            v-model="password"
            type="password"
            autocomplete="current-password"
            required
            class="w-full rounded-lg border px-4 py-3 outline-none"
            placeholder="••••••••"
          />
        </div>

        <p v-if="errorMessage" class="text-sm text-red-500">
          {{ errorMessage }}
        </p>

        <button
          type="submit"
          :disabled="loading"
          class="w-full rounded-lg bg-black px-4 py-3 font-medium text-white disabled:opacity-50"
        >
          {{ loading ? 'Signing in...' : 'Sign In' }}
        </button>
      </form>
    </div>
  </main>
</template>
