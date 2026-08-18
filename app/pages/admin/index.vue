<script setup lang="ts">
definePageMeta({
  layout: 'admin',
  middleware: 'admin',
})

const { data } = await useFetch('/api/auth/me')
</script>

<template>
  <div class="p-4 sm:ml-64 mt-14">
    <div class="p-4 border-1 border-default border-dashed rounded-base">
      <div class="grid grid-cols-3 gap-4 mb-4">
        <div class="flex items-center justify-center h-24 rounded-base bg-neutral-secondary-soft">
          <p class="text-fg-disabled">
            <svg
              class="w-5 h-5"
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
                stroke-linejoin="round"
                stroke-width="2"
                d="M5 12h14m-7 7V5"
              />
            </svg>
          </p>
        </div>
        <div class="flex items-center justify-center h-24 rounded-base bg-neutral-secondary-soft">
          <p class="text-fg-disabled">
            <svg
              class="w-5 h-5"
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
                stroke-linejoin="round"
                stroke-width="2"
                d="M5 12h14m-7 7V5"
              />
            </svg>
          </p>
        </div>
        <div class="flex items-center justify-center h-24 rounded-base bg-neutral-secondary-soft">
          <p class="text-fg-disabled">
            <svg
              class="w-5 h-5"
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
                stroke-linejoin="round"
                stroke-width="2"
                d="M5 12h14m-7 7V5"
              />
            </svg>
          </p>
        </div>
      </div>
      <div
        class="flex items-center justify-center h-48 rounded-base bg-neutral-secondary-soft mb-4"
      >
        <p class="text-fg-disabled">
          <svg
            class="w-5 h-5"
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
              stroke-linejoin="round"
              stroke-width="2"
              d="M5 12h14m-7 7V5"
            />
          </svg>
        </p>
      </div>
      <div class="grid grid-cols-2 gap-4 mb-4">
        <div class="flex items-center justify-center h-24 rounded-base bg-neutral-secondary-soft">
          <p class="text-fg-disabled">
            <svg
              class="w-5 h-5"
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
                stroke-linejoin="round"
                stroke-width="2"
                d="M5 12h14m-7 7V5"
              />
            </svg>
          </p>
        </div>
        <div class="flex items-center justify-center h-24 rounded-base bg-neutral-secondary-soft">
          <p class="text-fg-disabled">
            <svg
              class="w-5 h-5"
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
                stroke-linejoin="round"
                stroke-width="2"
                d="M5 12h14m-7 7V5"
              />
            </svg>
          </p>
        </div>
        <div class="flex items-center justify-center h-24 rounded-base bg-neutral-secondary-soft">
          <p class="text-fg-disabled">
            <svg
              class="w-5 h-5"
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
                stroke-linejoin="round"
                stroke-width="2"
                d="M5 12h14m-7 7V5"
              />
            </svg>
          </p>
        </div>
        <div class="flex items-center justify-center h-24 rounded-base bg-neutral-secondary-soft">
          <p class="text-fg-disabled">
            <svg
              class="w-5 h-5"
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
                stroke-linejoin="round"
                stroke-width="2"
                d="M5 12h14m-7 7V5"
              />
            </svg>
          </p>
        </div>
      </div>
      <div
        class="flex items-center justify-center h-48 rounded-base bg-neutral-secondary-soft mb-4"
      >
        <p class="text-fg-disabled">
          <svg
            class="w-5 h-5"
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
              stroke-linejoin="round"
              stroke-width="2"
              d="M5 12h14m-7 7V5"
            />
          </svg>
        </p>
      </div>
      <div class="grid grid-cols-2 gap-4">
        <div class="flex items-center justify-center h-24 rounded-base bg-neutral-secondary-soft">
          <p class="text-fg-disabled">
            <svg
              class="w-5 h-5"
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
                stroke-linejoin="round"
                stroke-width="2"
                d="M5 12h14m-7 7V5"
              />
            </svg>
          </p>
        </div>
        <div class="flex items-center justify-center h-24 rounded-base bg-neutral-secondary-soft">
          <p class="text-fg-disabled">
            <svg
              class="w-5 h-5"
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
                stroke-linejoin="round"
                stroke-width="2"
                d="M5 12h14m-7 7V5"
              />
            </svg>
          </p>
        </div>
        <div class="flex items-center justify-center h-24 rounded-base bg-neutral-secondary-soft">
          <p class="text-fg-disabled">
            <svg
              class="w-5 h-5"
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
                stroke-linejoin="round"
                stroke-width="2"
                d="M5 12h14m-7 7V5"
              />
            </svg>
          </p>
        </div>
        <div class="flex items-center justify-center h-24 rounded-base bg-neutral-secondary-soft">
          <p class="text-fg-disabled">
            <svg
              class="w-5 h-5"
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
                stroke-linejoin="round"
                stroke-width="2"
                d="M5 12h14m-7 7V5"
              />
            </svg>
          </p>
        </div>
      </div>
    </div>
  </div>

  <!-- <div class="min-h-screen mt-20 sm:ml-64">
    <main class="p-8">
      <h2 class="text-3xl font-bold">Welcome, {{ data?.user?.name }}</h2>

      <p class="mt-2 text-gray-500">
        {{ data?.user?.email }}
      </p>

      <div class="mt-8 grid gap-6 md:grid-cols-3">
        <div class="rounded-xl border p-6">
          <p class="text-sm text-gray-500">Services</p>

          <p class="mt-2 text-3xl font-bold">0</p>
        </div>

        <div class="rounded-xl border p-6">
          <p class="text-sm text-gray-500">Portfolio</p>

          <p class="mt-2 text-3xl font-bold">0</p>
        </div>

        <div class="rounded-xl border p-6">
          <p class="text-sm text-gray-500">Blog</p>

          <p class="mt-2 text-3xl font-bold">0</p>
        </div>
      </div>
    </main>
  </div> -->
</template>
