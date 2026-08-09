<script setup lang="ts">
import type { Blog } from '~/types/blog'

defineProps<{
  blogs: Blog[]
}>()
</script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
    <BlogCard v-for="blog in blogs" :key="blog.id" :blog="blog" />
  </div>
</template>
