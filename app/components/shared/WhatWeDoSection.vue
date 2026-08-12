<script setup lang="ts">
const rows = [
  [
    { text: 'Bold', width: 'w- md:w-40' },
    { text: 'Creative', white: true, width: 'md:w-60' },
    { text: 'Modern', width: 'md:w-56' },
    { text: 'Strategic', width: 'md:w-72' },
    { text: 'Success', width: 'md:w-64' },
    { text: 'Visual Identity', width: 'md:w-80' },
    { text: 'Web Design', width: 'md:w-72' },
    { text: 'Impactful', blue: true, width: 'md:w-72' },
    { text: 'Branding', width: 'md:w-64' },
    { text: 'Design', width: 'md:w-52' },
    { text: 'Solutions', white: true, width: 'md:w-72' },
    { text: 'Minimalist', width: 'md:w-72' },
    { text: 'Web Development', width: 'md:w-[400px]' },
    { text: 'Social Media', width: 'md:w-72' },
    { text: 'Content Creation', width: 'md:w-[430px]' },
    { text: 'Growth Driven', blue: true, width: 'md:w-[370px]' },
    { text: 'Result Oriented', width: 'md:w-[390px]' },
  ],
]

const toneClasses: Record<string, string> = {
  dark: 'text-[#1F1F1F]',
  light: 'text-white',
  blue: 'text-[#0000C8]',
}
</script>

<template>
  <section class="bg-[#242424] py-16 md:px-8">
    <div class="container mx-auto max-w-7xl">
      <div
        v-for="(row, index) in rows"
        :key="index"
        class="flex flex-wrap justify-center gap-1 md:gap-4 mb-3"
      >
        <div
          v-for="item in row"
          :key="item.text"
          class="bg-[#F1D500] flex justify-center items-center uppercase font-anton tracking-wide px-5 py-2 md:px-3 md:py-3 whitespace-nowrap text-[clamp(1.25rem,3.2vw,3rem)]"
          :class="[
            item.width,
            {
              'text-white': item.white,
              'text-[#0000C8]': item.blue,
            },
          ]"
        >
          {{ item.text }}
        </div>
      </div>

      <div class="flex justify-center items-center gap-3 mt-12">
        <Icon name="streamline:star-2-solid" size="30px" class="bg-semantic-0" />

        <span class="uppercasefont-bold text-white tracking-wide text-lg font-anton uppercase">
          Strict.Creative
        </span>
      </div>
    </div>
  </section>
</template>
