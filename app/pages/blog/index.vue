<script setup lang="ts">
const { getBlogs } = useBlog()

const { data: blogs } = await getBlogs()
</script>

<template>
  <section>
    <h1>Blog</h1>

    <BlogGrid :blogs="blogs ?? []" />
  </section>
</template>
