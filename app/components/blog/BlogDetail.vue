<script setup lang="ts">
import type { Blog } from '~/types/blog'

defineProps<{
  blog: Blog
}>()
</script>

<template>
  <section class="py-20">
    <div class="container mx-auto max-w-5xl">
      <img :src="blog.thumbnail" :alt="blog.title" class="w-full rounded-xl" />

      <div class="mt-8">
        <p class="text-sm text-blue-600">
          {{ blog.category }}
        </p>

        <h1 class="mt-3 text-5xl font-bold">
          {{ blog.title }}
        </h1>

        <div class="mt-6 text-gray-500">
          {{ blog.author }}

          •

          {{ blog.createdAt }}
        </div>

        <div class="prose prose-lg max-w-none mt-12" v-html="blog.content"></div>
      </div>
    </div>
  </section>
</template>
