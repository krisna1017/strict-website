<script setup lang="ts">
const isSidebarOpen = ref(false)
import HeaderAdmin from '~/components/layout/HeaderAdmin.vue'
import SidebarAdmin from '~/components/layout/SidebarAdmin.vue'
</script>

<template>
  <HeaderAdmin @toggle-sidebar="isSidebarOpen = !isSidebarOpen" />
  <SidebarAdmin :is-sidebar-open="isSidebarOpen" @close-sidebar="isSidebarOpen = false" />

  <main>
    <slot />
  </main>
</template>
