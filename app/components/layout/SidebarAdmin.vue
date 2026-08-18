<script setup lang="ts">
defineProps<{
  isSidebarOpen: boolean
}>()

const emit = defineEmits<{
  closeSidebar: []
}>()
</script>
<template>
  <aside class="fixed top-0 left-0 z-30 w-64 h-full transition-transform bg-white hidden md:block">
    <div class="h-full px-3 py-4 overflow-y-auto bg-neutral-primary-soft border-e border-default">
      <a href="https://flowbite.com/" class="flex items-center ps-2.5 mb-5">
        <img src="https://flowbite.com/docs/images/logo.svg" class="h-6 me-3" alt="Flowbite Logo" />
        <span class="self-center text-lg text-heading font-semibold whitespace-nowrap"
          >Flowbite</span
        >
      </a>
      <ul class="space-y-4 font-medium mt-10">
        <li>
          <NuxtLink
            to="/admin"
            class="flex items-center px-2 py-1.5 rounded-base hover:bg-neutral-0 hover:text-primary-0"
            active-class="bg-neutral-0 text-primary-0"
          >
            <Icon
              name="material-symbols:dashboard-outline"
              class="w-5 h-5 transition duration-75"
            />
            <span class="ms-3">Dashboard</span>
          </NuxtLink>
        </li>
        <li>
          <NuxtLink
            to="/admin/portfolio"
            class="flex items-center px-2 py-1.5 rounded-base hover:bg-neutral-0 hover:text-primary-0"
            active-class="bg-neutral-0 text-primary-0"
          >
            <Icon
              name="material-symbols:dashboard-outline"
              class="w-5 h-5 transition duration-75"
            />
            <span class="ms-3">Portfolio</span>
          </NuxtLink>
        </li>
        <li>
          <NuxtLink
            to="/admin/services"
            class="flex items-center px-2 py-1.5 rounded-base hover:bg-neutral-0 hover:text-primary-0"
            active-class="bg-neutral-0 text-primary-0"
          >
            <Icon
              name="material-symbols:dashboard-outline"
              class="w-5 h-5 transition duration-75"
            />
            <span class="ms-3">Services</span>
          </NuxtLink>
        </li>
        <li>
          <NuxtLink
            to="/admin/blog"
            class="flex items-center px-2 py-1.5 rounded-base hover:bg-neutral-0 hover:text-primary-0"
            active-class="bg-neutral-0 text-primary-0"
          >
            <Icon
              name="material-symbols:dashboard-outline"
              class="w-5 h-5 transition duration-75"
            />
            <span class="ms-3">Blog</span>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </aside>
  <!-- overlay mobile -->
  <div
    v-if="isSidebarOpen"
    @click="emit('closeSidebar')"
    class="fixed top-0 left-0 w-64 h-full bg-white shadow-xl flex justify-between md:hidden z-40"
  >
    <aside
      class="fixed top-0 left-0 w-64 h-screen transition-transform bg-white md:hidden p-6"
      :class="[isSidebarOpen ? 'translate-x-0' : '-translate-x-full']"
    >
      <div class="flex justify-between">
        <h2 class="text-black font-anton text-2xl">Strict Agency</h2>
        <button @click="emit('closeSidebar')" class="md:hidden p-2">✕</button>
      </div>
      <ul class="space-y-4 font-medium mt-10">
        <li>
          <NuxtLink
            to="/admin"
            class="flex items-center px-2 py-1.5 rounded-base hover:bg-neutral-0 hover:text-primary-0"
            active-class="bg-neutral-0 text-primary-0"
          >
            <Icon
              name="material-symbols:dashboard-outline"
              class="w-5 h-5 transition duration-75"
            />
            <span class="ms-3">Dashboard</span>
          </NuxtLink>
        </li>
        <li>
          <NuxtLink
            to="/admin/portfolio"
            class="flex items-center px-2 py-1.5 rounded-base hover:bg-neutral-0 hover:text-primary-0"
            active-class="bg-neutral-0 text-primary-0"
          >
            <Icon
              name="material-symbols:dashboard-outline"
              class="w-5 h-5 transition duration-75"
            />
            <span class="ms-3">Portfolio</span>
          </NuxtLink>
        </li>
        <li>
          <NuxtLink
            to="/admin/services"
            class="flex items-center px-2 py-1.5 rounded-base hover:bg-neutral-0 hover:text-primary-0"
            active-class="bg-neutral-0 text-primary-0"
          >
            <Icon
              name="material-symbols:dashboard-outline"
              class="w-5 h-5 transition duration-75"
            />
            <span class="ms-3">Services</span>
          </NuxtLink>
        </li>
        <li>
          <NuxtLink
            to="/admin/blog"
            class="flex items-center px-2 py-1.5 rounded-base hover:bg-neutral-0 hover:text-primary-0"
            active-class="bg-neutral-0 text-primary-0"
          >
            <Icon
              name="material-symbols:dashboard-outline"
              class="w-5 h-5 transition duration-75"
            />
            <span class="ms-3">Blog</span>
          </NuxtLink>
        </li>
      </ul>
    </aside>
  </div>
</template>
