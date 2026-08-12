<script setup lang="ts">
import type { Service } from '~/types/service'

const props = defineProps<{
  service: Service
  index: number
}>()

const cardClass = computed(() => {
  return props.service.variant === 'blue' ? 'bg-[#0000C8]' : 'bg-[#37383A]'
})
</script>

<template>
  <NuxtLink :to="`/services/${service.slug}`" class="block">
    <article
      :class="[
        'group flex flex-col h-[488px] p-4',
        'transition-transform duration-300 hover:scale-[1.02]',
        'cursor-pointer',
        cardClass,
      ]"
    >
      <!-- Top -->
      <div :class="['flex justify-between items-center', index === 1 ? 'order-2' : 'order-1']">
        <span class="flex-1 uppercase text-white text-[30px] font-anton leading-tight pr-4">
          {{ service.title }}
        </span>

        <div class="bg-semantic-0 w-16 h-16 rounded-full shrink-0 flex justify-center items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="30"
            height="30"
            class="-rotate-45 transition-transform duration-300 ease-out group-hover:rotate-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </div>
      </div>

      <!-- Divider -->
      <div :class="['h-[1px] bg-[#4E4F50]', index === 1 ? 'order-3 my-4' : 'order-2 my-4']" />

      <!-- Description -->
      <p :class="['text-gray-300 text-[16px] text-justify', index === 1 ? 'order-4' : 'order-3']">
        {{ service.description }}
      </p>

      <!-- Image -->
      <div
        :class="[
          'h-[200px] bg-[#4E4F50] overflow-hidden',

          index === 1 ? 'order-1 mt-0 mb-4' : 'order-4 mt-4',
        ]"
      >
        <img
          :src="service.image"
          :alt="service.title"
          class="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
    </article>
  </NuxtLink>
</template>
