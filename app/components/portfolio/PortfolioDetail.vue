<script setup lang="ts">
import type { Portfolio } from '~/types/portfolio'

defineProps<{
  portfolio: Portfolio
}>()
</script>

<template>
  <section class="max-w-7xl mx-auto py-10 md:py-20 px-4 lg:px-8">
    <div class="grid grid-cols-12 gap-4 mb-6">
      <div class="col-span-12 lg:col-span-8">
        <img
          :src="portfolio.image"
          :alt="portfolio.title"
          class="w-full h-[250px] lg:h-[500px] object-cover"
        />
      </div>

      <div
        class="col-span-12 lg:col-span-4 order-3 lg:order-2 bg-secondary-0 text-white px-6 py-10 space-y-4"
      >
        <div class="flex items-center gap-4">
          <div class="flex items-center justify-center bg-semantic-0 rounded-full p-4">
            <Icon name="mdi:user-outline" class="w-10 h-10 text-secondary-0" />
          </div>
          <div class="flex flex-col">
            <h3 class="uppercase font-anton text-gray-500 text-base">the client</h3>
            <span class="font-poppins uppercase text-white text-base">{{ portfolio.client }}</span>
          </div>
        </div>
        <hr class="border-t-2 border-gray-300" />
        <div class="flex items-center gap-4">
          <div class="flex items-center justify-center bg-semantic-0 rounded-full p-4">
            <Icon name="cil:industry" class="w-10 h-10 text-secondary-0" />
          </div>
          <div class="flex flex-col">
            <h3 class="uppercase font-anton text-gray-500 text-base">industry</h3>
            <span class="font-poppins uppercase text-white text-base">{{
              portfolio.industry
            }}</span>
          </div>
        </div>
        <hr class="border-t-2 border-gray-300" />
        <div class="flex items-center gap-4">
          <div class="flex items-center justify-center bg-semantic-0 rounded-full p-4">
            <Icon name="ion:time-outline" class="w-10 h-10 text-secondary-0" />
          </div>
          <div class="flex flex-col">
            <h3 class="uppercase font-anton text-gray-500 text-base">project duration</h3>
            <span class="font-poppins uppercase text-white text-base">{{
              portfolio.projectDuration
            }}</span>
          </div>
        </div>
        <hr class="border-t-2 border-gray-300" />
        <div class="flex items-center gap-4">
          <div class="flex items-center justify-center bg-semantic-0 rounded-full p-4">
            <Icon name="solar:delivery-outline" class="w-10 h-10 text-secondary-0" />
          </div>
          <div class="flex flex-col">
            <h3 class="uppercase font-anton text-gray-500 text-base">derivelables</h3>
            <span class="font-poppins uppercase text-white text-base">{{ portfolio.client }}</span>
          </div>
        </div>
      </div>

      <div class="col-span-12 order-2 lg-order-3">
        <div
          class="flex flex-col md:flex-row justify-center md:justify-between text-center md:items-end"
        >
          <h1 class="mt-3 text-4xl font-anton uppercase">
            {{ portfolio.title }}
          </h1>
          <p class="text-base text-primary-0 font-poppins uppercase">
            {{ portfolio.category }}
          </p>
        </div>
        <div class="md:hidden col-span-12 border-2 min-w-full border-gray-500 mt-4"></div>
        <p class="mt-6 text-base text-center md:text-start text-gray-500 font-poppins">
          {{ portfolio.description }}
        </p>
      </div>
    </div>

    <div class="mt-8 grid grid-cols-12 gap-4">
      <div
        class="col-span-12 lg:col-span-4 h-[306px] bg-secondary-0 p-6 flex flex-col justify-between"
      >
        <h1 class="text-semantic-0 font-anton text-2xl uppercase">phase 1</h1>
        <div class="flex flex-col gap-2">
          <h1 class="text-white text-3xl uppercase font-anton">content strategy.</h1>
          <p class="text-base text-gray-400 opa font-poppins">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Reiciendis, odio impedit
            nostrum error veniam deleniti cupiditate magni porro placeat iusto.
          </p>
        </div>
      </div>
      <div
        class="col-span-12 lg:col-span-4 h-[306px] bg-secondary-0 p-6 flex flex-col justify-between"
      >
        <h1 class="text-semantic-0 font-anton text-2xl uppercase">phase 2</h1>
        <div class="flex flex-col gap-2">
          <h1 class="text-white text-3xl uppercase font-anton">content strategy.</h1>
          <p class="text-base text-gray-400 opa font-poppins">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Reiciendis, odio impedit
            nostrum error veniam deleniti cupiditate magni porro placeat iusto.
          </p>
        </div>
      </div>
      <div
        class="col-span-12 lg:col-span-4 h-[306px] bg-secondary-0 p-6 flex flex-col justify-between"
      >
        <h1 class="text-semantic-0 font-anton text-2xl uppercase">phase 3</h1>
        <div class="flex flex-col gap-2">
          <h1 class="text-white text-3xl uppercase font-anton">content strategy.</h1>
          <p class="text-base text-gray-400 opa font-poppins">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Reiciendis, odio impedit
            nostrum error veniam deleniti cupiditate magni porro placeat iusto.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
