<script setup lang="ts">
import type { Blog } from '~/types/blog'

defineProps<{
  blog: Blog
}>()
</script>

<template>
  <article class="group">
    <NuxtLink :to="`/blog/${blog.slug}`">
      <div class="overflow-hidden h-[361px] w-full">
        <img
          :src="blog.thumbnail"
          :alt="blog.title"
          class="object-cover w-full h-full transition-transform duration-500 ease-out hover:scale-110 hover:brightness-125"
        />
      </div>

      <div class="mt-3">
        <div class="flex items-center gap-2 font-poppins">
          <span class="text-sm bg-semantic-0 px-4 py-1 rounded-full">{{ blog.createdAt }}</span>
          <p class="text-sm bg-semantic-0 px-4 py-1 rounded-full">
            {{ blog.category }}
          </p>
        </div>

        <h3 class="mt-2 text-2xl uppercase">
          {{ blog.title }}
        </h3>
      </div>
    </NuxtLink>
  </article>
</template>
