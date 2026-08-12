<script setup lang="ts">
import PageHero from '~/components/shared/PageHero.vue'

const { data: hero, error } = await usePageHero('contact')
</script>

<template>
  <div>
    <main>
      <PageHero v-if="hero" :data="hero" />
    </main>
  </div>
</template>
