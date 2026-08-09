<script setup lang="ts">
import type { Portfolio } from '~/types/portfolio'

defineProps<{
  portfolio: Portfolio
}>()
</script>

<template>
  <article class="break-inside-avoid mb-2 group">
    <NuxtLink :to="`/portfolio/${portfolio.slug}`">
      <img
        :src="portfolio.image"
        :alt="portfolio.title"
        class="w-full object-cover transition duration-500 group-hover:scale-[1.03]"
      />

      <div class="mt-3">
        <p class="uppercase text-sm tracking-normal text-neutral-500">
          {{ portfolio.category }}
        </p>

        <h3 class="text-2xl md:text-3xl tracking-wide uppercase font-anton">
          {{ portfolio.title }}
        </h3>
      </div>
    </NuxtLink>
  </article>
</template>
