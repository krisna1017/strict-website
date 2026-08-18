<script setup lang="ts">
import type { Blog } from '~/types/blog'

defineProps<{
  blog: Blog
  otherBlog: Blog[]
}>()
</script>

<template>
  <section class="max-w-7xl mx-auto mt-10 md:mt-20 py-20 px-4 lg:px-8">
    <div class="grid grid-cols-12 gap-4 mb-6">
      <div class="col-span-12 md:col-span-8">
        <img
          :src="blog.thumbnail"
          :alt="blog.title"
          class="w-full h-[400px] lg:h-[500px] object-cover"
        />
      </div>
      <div class="col-span-12 md:col-span-4 order-3 md:order-2">
        <div class="bg-secondary-0 p-6 space-y-4 text-white font-anton">
          <h1 class="text-2xl lg:text-3xl uppercase text-center">Recent Blogs</h1>
          <hr class="w-full border-2 border-t border-gray-300" />
          <div class="space-y-4">
            <NuxtLink v-for="item in otherBlog" :key="item.slug" :to="`/blog/${item.slug}`">
              <div
                class="flex items-center justify-between border-2 border-semantic-0 px-4 py-2 mb-4"
              >
                <h3 class="text-xl font-medium">
                  {{ item.title }}
                </h3>
                <span class="transition-transform duration-300 group-hover:translate-x-1"> → </span>
              </div>
            </NuxtLink>
          </div>
        </div>
      </div>

      <div class="col-span-12 order-2 md:order-3 mt-8">
        <p class="text-sm text-blue-600">
          {{ blog.category }}
        </p>

        <h1 class="mt-3 text-4xl md:text-5xl font-bold">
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
