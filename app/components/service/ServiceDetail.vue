<script setup lang="ts">
import type { Service } from '~/types/service'
import ProcessSection from '~/components/shared/ProcessSection.vue'
import FaqSection from '~/components/service/FaqSection.vue'

defineProps<{
  service: Service
  otherServices: Service[]
}>()
</script>

<template>
  <section class="max-w-7xl mx-auto px-4 lg:px-8 py-10 md:py-20">
    <div class="grid grid-cols-12 gap-4 mb-6">
      <div class="col-span-12 md:col-span-8 order-1 space-y-4">
        <!-- Image -->
        <div class="w-full h-[250px] lg:h-[500px]">
          <img :src="service.image" :alt="service.title" class="w-full h-full object-cover" />
        </div>
        <div class="flex flex-col md:flex-row text-center md:justify-between md:items-center">
          <h1 class="font-anton text-2xl lg:text-4xl uppercase">Crafting Your Unique Brand.</h1>
          <span class="font-poppins uppercase text-base text-primary-0">{{ service.title }}</span>
        </div>
        <hr class="w-full border-2 border-t border-gray-300" />
        <p>{{ service.description }}</p>
      </div>
      <div class="col-span-12 md:col-span-4 order-6 md:order-2 text-white font-anton">
        <div class="bg-secondary-0 p-6 space-y-4">
          <h1 class="text-2xl lg:text-3xl uppercase text-center">Recent Services</h1>
          <hr class="w-full border-2 border-t border-gray-300" />
          <div class="space-y-4">
            <NuxtLink v-for="item in otherServices" :key="item.slug" :to="`/services/${item.slug}`">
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

      <h2 class="col-span-12 order-2 md:order-3 font-anton text-3xl uppercase mt-4">
        what we offer
      </h2>

      <div class="col-span-12 order-3 md:order-4 md:col-span-4 p-6 bg-secondary-0 space-y-4">
        <div class="flex gap-4 items-center">
          <div class="p-1 rounded-full bg-semantic-0 flex items-center justify-center shrink-0">
            <Icon name="bitcoin-icons:node-0-connections-outline" class="w-12 h-12 text-black" />
          </div>
          <span class="font-anton uppercase text-2xl text-white">collaboration</span>
        </div>
        <p class="text-gray-300 text-justify font-poppins">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod consectetur voluptate
          praesentium, modi quis perferendis ea sequi cupiditate excepturi doloribus quasi
        </p>
      </div>
      <div class="col-span-12 order-4 md:order-5 md:col-span-4 p-6 bg-secondary-0 space-y-4">
        <div class="flex gap-4 items-center">
          <div class="p-1 rounded-full bg-semantic-0 flex items-center justify-center shrink-0">
            <Icon name="bitcoin-icons:node-0-connections-outline" class="w-12 h-12 text-black" />
          </div>
          <span class="font-anton uppercase text-2xl text-white">collaboration</span>
        </div>
        <p class="text-gray-300 text-justify font-poppins">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod consectetur voluptate
          praesentium, modi quis perferendis ea sequi cupiditate excepturi doloribus quasi
        </p>
      </div>
      <div class="col-span-12 md:col-span-4 p-6 order-5 md:order-6 bg-secondary-0 space-y-4">
        <div class="flex gap-4 items-center">
          <div class="p-1 rounded-full bg-semantic-0 flex items-center justify-center shrink-0">
            <Icon name="bitcoin-icons:node-0-connections-outline" class="w-12 h-12 text-black" />
          </div>
          <span class="font-anton uppercase text-2xl text-white">collaboration</span>
        </div>
        <p class="text-gray-300 text-justify font-poppins">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod consectetur voluptate
          praesentium, modi quis perferendis ea sequi cupiditate excepturi doloribus quasi
        </p>
      </div>
    </div>
  </section>

  <ProcessSection variant="dark" />
  <FaqSection />
</template>
