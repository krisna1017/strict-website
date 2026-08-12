<script setup lang="ts">
import type { PageHero } from '~/types/pageHero'

defineProps<{
  data: PageHero
}>()
</script>

<template>
  <section class="bg-primary-0 text-white">
    <div class="max-w-7xl mx-auto px-4 lg:px-8 py-20 lg:py-32 text-center">
      <h1 class="text-4xl lg:text-8xl mb-4 mt-28 text-semantic-0 uppercase font-anton">
        {{ data.title }}
      </h1>
      <p class="text-lg lg:text-xl uppercase font-poppins">
        {{ data.label }}
      </p>
    </div>
  </section>
</template>
