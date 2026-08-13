<script setup lang="ts">
import type { Service } from '~/types/service'

defineProps<{
  service: Service
  otherServices: Service[]
}>()
</script>

<template>
  <section class="max-w-7xl mx-auto px-4 lg:px-8 py-20">
    <div class="grid grid-cols-12 gap-4">
      <div class="col-span-8 space-y-4">
        <!-- Image -->
        <div class="w-full h-[400px] lg:h-[600px]">
          <img :src="service.image" :alt="service.title" class="w-full h-full object-cover" />
        </div>
        <div class="flex justify-between items-center">
          <h1 class="font-anton text-2xl lg:text-4xl uppercase">Crafting Your Unique Brand.</h1>
          <span class="font-poppins uppercase text-base text-primary-0">{{ service.title }}</span>
        </div>
        <hr class="w-full border-2 border-t border-gray-300" />
        <p>{{ service.description }}</p>
      </div>
      <div class="col-span-4 text-white font-anton">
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
    </div>
  </section>
</template>
