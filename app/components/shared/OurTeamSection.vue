<script setup>
import { ref } from 'vue'

// Menyimpan ID/index item yang sedang aktif (Default: item pertama / index 0)
const activeIndex = ref(0)

const teamMembers = [
  {
    name: 'Sagara',
    role: 'project manager',
    image: '/images/team/sagara.png',
    objectPos: 'object-[center_20%] lg:object-center',
  },
  {
    name: 'Dawista',
    role: 'creative director',
    image: '/images/team/dawis.png',
    objectPos: 'object-[center_25%] lg:object-[center_40%]',
  },
  {
    name: 'Krisna',
    role: 'software engineer',
    image: '/images/team/krisna.png',
    objectPos: 'object-[center_20%] lg:object-[center_25%]',
  },
]
</script>

<template>
  <section class="py-16 bg-neutral-0">
    <div class="mx-auto max-w-7xl px-4 lg:px-8">
      <div class="grid grid-cols-12 gap-8">
        <!-- left -->
        <div class="col-span-12 lg:col-span-5 space-y-2">
          <div class="flex items-center gap-2">
            <Icon name="streamline:star-2-solid" size="30px" class="bg-semantic-0" />
            <span class="uppercase font-anton tracking-wide text-base"> meet the expert </span>
          </div>
          <h2 class="uppercase font-anton text-[28px] lg:text-[68px]">team of expert</h2>
          <p class="text-justify font-poppins text-stone-700">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident, totam magni. Ut
            eligendi error explicabo sint! Nemo error ex delectus ducimus deserunt excepturi
            voluptatibus unde repellat veniam modi, aspernatur quibusdam adipisci eos provident,
            asperiores saepe labore harum, sint iusto quisquam?
          </p>
        </div>

        <!-- right -->
        <div class="col-span-12 lg:col-span-7 overflow-hidden">
          <!-- Container Utama Accordion -->
          <div
            class="group/accordion flex flex-col lg:flex-row lg:flex-nowrap items-center h-[500px] w-full mx-auto font-anton uppercase lg:gap-4"
          >
            <div
              v-for="(member, index) in teamMembers"
              :key="index"
              @click="activeIndex = index"
              @mouseenter="activeIndex = index"
              class="relative group/card w-full lg:w-auto lg:min-w-[140px] transition-all duration-700 ease-in-out overflow-hidden cursor-pointer"
              :class="[
                // Di mobile: kontrol tinggi. Di desktop: kontrol flex-grow
                activeIndex === index
                  ? 'h-[200px] lg:h-[500px] flex-[2_1_0%]'
                  : 'h-[100px] lg:h-[500px] flex-[0.8_1_0%] lg:flex-[1_1_0%]',
              ]"
            >
              <img
                class="h-full w-full object-cover transition-transform duration-700 ease-in-out"
                :class="member.objectPos"
                :src="member.image"
                :alt="member.name"
              />

              <!-- Overlay Text -->
              <div
                class="absolute inset-0 flex flex-col justify-end bg-gradient-to-t p-6 lg:p-10 text-white from-black/80 via-black/20 to-transparent transition-opacity duration-500 pointer-events-none"
                :class="activeIndex === index ? 'opacity-100' : 'opacity-0 lg:opacity-0'"
              >
                <h1 class="text-2xl lg:text-3xl">{{ member.name }}</h1>
                <p class="text-sm lg:text-base font-poppins tracking-wider text-semantic-0">
                  {{ member.role }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
