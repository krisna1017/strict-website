<script setup lang="ts">
import type { Blog } from '~/types/blog'

defineProps<{
  blogs: Blog[]
}>()
</script>

<template>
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
            necessitatibus itaque libero laudantium veniam ad deleniti obcaecati quisquam, voluptate
            eum nostrum, temporibus repellendus harum iure commodi enim.
          </p>

          <NuxtLink to="/blog">
            <div
              class="mt-4 uppercase tracking-widest py-2 px-6 border-2 flex items-center gap-2 border-primary-0 w-fit hover:bg-primary-0 hover:text-neutral-0 transition duration-300"
            >
              View All Blog
              <div
                class="flex items-center justify-center w-4 h-4 rounded-full bg-secondary-0 text-white hover:bg-neutral-0 hover:text-secondary-0 transition duration-300"
              >
                <Icon name="oui:arrow-right" size="12px" />
              </div>
            </div>
          </NuxtLink>
        </div>
      </div>

      <BlogGrid :blogs="blogs" />
    </div>
  </section>
</template>
