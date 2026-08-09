<script setup lang="ts">
import type { Portfolio } from '~/types/portfolio'

defineProps<{
  portfolio: Portfolio
}>()
</script>

<template>
  <section class="py-20">
    <div class="container mx-auto max-w-5xl">
      <img :src="portfolio.image" :alt="portfolio.title" class="w-full rounded-xl" />

      <div class="mt-8">
        <p class="text-sm text-blue-600">
          {{ portfolio.category }}
        </p>

        <h1 class="mt-3 text-5xl font-bold">
          {{ portfolio.title }}
        </h1>

        <div class="mt-6 text-gray-500">
          {{ portfolio.author }}

          •

          {{ portfolio.createdAt }}
        </div>

        <div class="prose prose-lg max-w-none mt-12" v-html="portfolio.content"></div>
      </div>
    </div>
  </section>
</template>
