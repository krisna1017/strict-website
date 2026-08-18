<script setup lang="ts">
import HeaderDefault from '~/components/layout/HeaderDefault.vue'
import FooterDefault from '~/components/layout/FooterDefault.vue'

import { ref } from 'vue'

const isOpen = ref(false)

const toggleMenu = () => {
  isOpen.value = !isOpen.value
}
</script>

<template>
  <div>
    <HeaderDefault />

    <main>
      <slot />
    </main>

    <FooterDefault />
  </div>
</template>
