<script setup lang="ts">
import type { Service } from '~/types/service'

defineProps<{
  service: Service
}>()
</script>

<template>
  <section class="max-w-7xl mx-auto px-4 lg:px-8 py-20">
    <!-- Header -->
    <div class="grid grid-cols-12 gap-8 items-end mb-16">
      <div class="col-span-12 lg:col-span-8">
        <p class="font-anton text-semantic-0 uppercase text-lg mb-4">what we do</p>

        <h1 class="font-anton uppercase text-white text-5xl lg:text-8xl leading-none">
          {{ service.title }}
        </h1>
      </div>

      <div class="col-span-12 lg:col-span-4">
        <p class="text-gray-300 text-lg leading-relaxed">
          {{ service.description }}
        </p>
      </div>
    </div>

    <!-- Image -->
    <div class="w-full h-[400px] lg:h-[650px] overflow-hidden">
      <img :src="service.image" :alt="service.title" class="w-full h-full object-cover" />
    </div>
  </section>
</template>
