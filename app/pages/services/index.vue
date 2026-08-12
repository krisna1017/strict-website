<script setup lang="ts">
import PageHero from '~/components/shared/PageHero.vue'
import ProcessSection from '~/components/shared/ProcessSection.vue'
const { data: hero } = await usePageHero('services')

const { getServices } = useService()

const { data: services, error } = await getServices()

if (error.value) {
  console.error('Service error:', error.value)
}
</script>

<template>
  <main>
    <PageHero v-if="hero" :data="hero" />

    <section class="min-h-screen bg-neutral-0 py-16 font-poppins">
      <!-- top -->
      <div class="flex items-center gap-3 max-w-7xl px-4 md:px-8 mx-auto">
        <Icon name="streamline:star-2-solid" size="30px" class="bg-semantic-0" />
        <span class="font-anton font-regular text-black text-[16px] uppercase"> who we are </span>
      </div>

      <div
        class="grid grid-cols-12 row-span-2 max-w-7xl h-auto place-items-start px-4 md:px-8 gap-4 mb-10 mx-auto"
      >
        <div class="title-hero col-span-12 lg:col-span-6 row-span-1">
          <span class="font-anton font-regular text-black text-[28px] lg:text-[68px] uppercase"
            >empowering brands with creativity</span
          >
        </div>
        <div class="get-started col-span-12 lg:col-span-6 row-span-2 md:pt-4 space-y-4">
          <p class="text-justify">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga distinctio qui dolore
            necessitatibus itaque libero laudantium veniam ad deleniti obcaecati quisquam, voluptate
            eum nostrum, temporibus repellendus harum iure commodi enim.
          </p>
        </div>
      </div>

      <div class="max-w-7xl mx-auto px-4 lg:px-8">
        <ServiceGrid :services="services ?? []" />
      </div>
    </section>

    <ProcessSection variant="light" />
  </main>
</template>
