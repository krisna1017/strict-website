<script setup lang="ts">
const route = useRoute()

const { getBlog } = useBlog()

const { data: blog, error } = await getBlog(route.params.slug as string)

if (error.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Blog tidak ditemukan',
  })
}
</script>

<template>
  <BlogDetail v-if="blog" :blog="blog" />
</template>
