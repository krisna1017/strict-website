<script setup lang="ts">
import type { Service } from '~/types/service'

defineProps<{
  services: Service[]
}>()
</script>

<template>
  <section class="min-h-screen bg-[#242526] py-16 font-poppins">
    <!-- TOP -->
    <div
      class="grid grid-cols-12 max-w-7xl h-auto place-items-start px-4 lg:px-8 gap-6 mb-10 mx-auto"
    >
      <!-- Label -->
      <div class="col-span-12 lg:col-span-2 space-x-3 flex items-center">
        <Icon name="streamline:star-2-solid" size="30px" class="bg-semantic-0" />

        <span class="font-anton text-white text-[16px] uppercase"> what we do </span>
      </div>

      <!-- Title -->
      <div class="col-span-12 lg:col-span-8 lg:col-start-3 leading-none">
        <span class="font-anton font-regular text-white text-[28px] lg:text-[68px] uppercase">
          designing for seamless and
        </span>
      </div>

      <div class="col-span-12 lg:col-span-8 lg:col-start-3 lg:row-start-2 leading-none">
        <span class="font-anton font-regular text-white text-[28px] lg:text-[68px] uppercase">
          enjoyable interactions
        </span>
      </div>

      <!-- Button -->
      <div class="col-span-12 lg:col-span-2 lg:row-start-2 lg:col-start-11 lg:justify-self-end">
        <NuxtLink
          to="/services"
          class="bg-transparent text-white font-anton border border-semantic-0 uppercase text-[16px] tracking-widest py-2 px-6 hover:text-black hover:bg-semantic-0 transition duration-300 flex items-center gap-2"
        >
          all service

          <div
            class="flex items-center justify-center w-4 h-4 rounded-full bg-neutral-0 text-secondary-0"
          >
            <Icon name="oui:arrow-right" size="12px" />
          </div>
        </NuxtLink>
      </div>
    </div>

    <!-- SERVICE GRID -->
    <div class="max-w-7xl mx-auto px-4 lg:px-8">
      <ServiceGrid :services="services" />
    </div>
  </section>
</template>
