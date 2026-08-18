<script setup lang="ts">
const emit = defineEmits<{
  toggleSidebar: []
}>()
async function logout() {
  await $fetch('/api/auth/logout', {
    method: 'POST',
  })

  await navigateTo('/admin/login')
}
</script>

<template>
  <nav class="fixed top-0 z-40 w-full bg-white border-b border-default">
    <div class="px-3 py-3 lg:px-5 lg:pl-3">
      <div class="flex items-center justify-between">
        <div class="flex items-center justify-start rtl:justify-end">
          <button
            @click="emit('toggleSidebar')"
            type="button"
            class="md:hidden text-heading bg-transparent box-border border border-transparent hover:bg-neutral-secondary-medium focus:ring-4 focus:ring-neutral-tertiary font-medium leading-5 rounded-base text-sm p-2 focus:outline-none"
          >
            <span class="sr-only">Open sidebar</span>
            <svg
              class="w-6 h-6"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                stroke-linecap="round"
                stroke-width="2"
                d="M5 7h14M5 12h14M5 17h10"
              />
            </svg>
          </button>
          <h5>Strict Agency Admin</h5>
        </div>
        <button
          @click="logout"
          class="text-md font-anton text-red-700 hover:text-white bg-transparent border-2 border-red-700 hover:bg-red-700 py-1 px-6 rounded-full transition-all duration-300 ease-in-out"
        >
          Logout
        </button>
      </div>
    </div>
  </nav>
</template>
