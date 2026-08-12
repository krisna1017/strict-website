<script setup lang="ts">
import PageHero from '~/components/shared/PageHero.vue'
import AboutSection from '~/components/shared/AboutSection.vue'
import whatWeDoSection from '~/components/shared/WhatWeDoSection.vue'
import ourTeamSection from '~/components/shared/OurTeamSection.vue'
import ProcessSection from '~/components/shared/ProcessSection.vue'

const { data: hero, error } = await usePageHero('about')

// console.log('ABOUT HERO:', hero.value)
// console.log('ABOUT ERROR:', error.value)
</script>

<template>
  <main>
    <PageHero v-if="hero" :data="hero" />
    <AboutSection />
    <whatWeDoSection />
    <ourTeamSection />
    <ProcessSection variant="light" />
  </main>
</template>
