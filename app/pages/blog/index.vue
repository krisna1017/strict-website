<script setup lang="ts">
import PageHero from '~/components/shared/PageHero.vue'

const { data: hero, error } = await usePageHero('blog')

const { getBlogs } = useBlog()

const { data: blogs } = await getBlogs()
</script>

<template>
  <main>
    <PageHero v-if="hero" :data="hero" />

    <section class="py-16 font-anton">
      <div class="container max-w-7xl mx-auto px-4 md:px-8">
        <div class="flex items-center gap-3 mb-3">
          <Icon name="streamline:star-2-solid" size="30px" class="bg-semantic-0" />
          <h2 class="uppercase tracking-wide text-base">Latest Blog</h2>
        </div>

        <div class="grid grid-cols-12 row-span-2 h-auto gap-4 mb-10">
          <div class="title-hero col-span-12 lg:col-span-6 row-span-1">
            <h2 class="font-anton text-[28px] lg:text-[68px] uppercase leading-snug">
              stay inspired with our latest insight
            </h2>
          </div>
          <div class="get-started col-span-12 lg:col-span-6 row-span-2">
            <p class="text-justify font-poppins text-black opacity-60">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga distinctio qui dolore
              necessitatibus itaque libero laudantium veniam ad deleniti obcaecati quisquam,
              voluptate eum nostrum, temporibus repellendus harum iure commodi enim.
            </p>
          </div>
        </div>

        <BlogGrid :blogs="blogs ?? []" />
      </div>
    </section>
  </main>
</template>
