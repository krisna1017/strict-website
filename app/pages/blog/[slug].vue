<script setup lang="ts">
const route = useRoute()

const { getBlog, getBlogs } = useBlog()

const { data: blog, error } = await getBlog(route.params.slug as string)

if (error.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Blog tidak ditemukan',
  })
}

const { data: blogs } = await getBlogs()

const otherBlog = computed(() => {
  return blogs.value?.filter((blogs) => blogs.slug !== route.params.slug) ?? []
})
</script>

<template>
  <BlogDetail v-if="blog" :blog="blog" :other-blog="otherBlog" />
</template>
