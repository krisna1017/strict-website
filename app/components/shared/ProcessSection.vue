<script setup lang="ts">
type Props = {
  variant?: 'dark' | 'light'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'dark',
})

const backgroundClass = computed(() => {
  return props.variant === 'light' ? 'bg-neutral-0 text-secondary-0' : 'bg-secondary-0 text-white'
})

const textClass = computed(() => {
  return props.variant === 'light' ? 'text-secondary-0' : 'text-white'
})
</script>

<template>
  <section :class="['min-h-screen py-16 font-poppins', backgroundClass]">
    <!-- top -->
    <div class="flex items-center gap-3 max-w-7xl mx-auto px-4 md:px-8 mb-4">
      <Icon name="streamline:star-2-solid" size="30px" class="bg-semantic-0" />
      <span :class="['font-anton font-regular text-[16px] uppercase', textClass]"
        >our proven process</span
      >
    </div>
    <div
      class="grid grid-cols-12 row-span-2 max-w-7xl h-auto place-items-start px-4 md:px-8 gap-4 mb-10 mx-auto"
    >
      <div class="title-hero col-span-12 lg:col-span-6 row-span-1">
        <h2 class="font-anton font-regular text-[28px] lg:text-[68px] uppercase leading-none">
          from idea to reality
        </h2>
      </div>
      <div class="get-started col-span-12 lg:col-span-6 row-span-2">
        <p :class="['opacity-50 text-justify', textClass]">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga distinctio qui dolore
          necessitatibus itaque libero laudantium veniam ad deleniti obcaecati quisquam, voluptate
          eum nostrum, temporibus repellendus harum iure commodi enim.
        </p>
      </div>
    </div>
    <div class="grid grid-cols-12 gap-4 max-w-7xl mx-auto px-4 md:px-8">
      <!-- Service items will be added here -->
      <!-- 1 -->
      <div
        class="h-[220px] lg:h-[320px] col-span-12 md:col-span-6 lg:col-span-3 flex flex-col justify-between bg-primary-0 p-8"
      >
        <!-- top -->
        <div class="flex justify-between items-center">
          <span
            class="font-anton text-5xl lg:text-6xl text-transparent [-webkit-text-stroke:1px_white]"
            >01</span
          >
          <span class="uppercase text-yellow-400 text-2xl lg:text-3xl font-anton leading-tight"
            >discovery</span
          >
        </div>

        <!-- description -->
        <span
          class="text-white text-center md:text-start text-3xl lg:text-4xl leading-tight uppercase font-anton"
          >know your brand</span
        >
      </div>

      <!-- 2 -->
      <div
        class="h-[220px] lg:h-[320px] col-span-12 md:col-span-6 lg:col-span-3 flex flex-col justify-between bg-[#37383A] p-8"
      >
        <!-- top -->
        <div class="flex justify-between items-center">
          <span
            class="font-anton text-5xl lg:text-6xl text-transparent [-webkit-text-stroke:1px_white]"
            >02</span
          >
          <span class="uppercase text-yellow-400 text-2xl lg:text-3xl font-anton leading-tight"
            >strategy</span
          >
        </div>

        <!-- description -->
        <span
          class="text-white text-center md:text-start text-3xl lg:text-4xl leading-tight uppercase font-anton"
          >plan for growth</span
        >
      </div>

      <!-- 3 -->
      <div
        class="h-[220px] lg:h-[320px] col-span-12 md:col-span-6 lg:col-span-3 flex flex-col justify-between bg-primary-0 p-8"
      >
        <!-- top -->
        <div class="flex justify-between items-center">
          <span
            class="font-anton text-5xl lg:text-6xl text-transparent [-webkit-text-stroke:1px_white]"
            >03</span
          >
          <span class="uppercase text-yellow-400 text-2xl lg:text-3xl font-anton leading-tight"
            >create</span
          >
        </div>

        <!-- description -->
        <span
          class="text-white text-center md:text-start text-3xl lg:text-4xl leading-tight uppercase font-anton"
          >bring design to life</span
        >
      </div>

      <!-- 4 -->
      <div
        class="h-[220px] lg:h-[320px] col-span-12 md:col-span-6 lg:col-span-3 flex flex-col justify-between bg-[#37383A] p-8"
      >
        <!-- top -->
        <div class="flex justify-between items-center">
          <span
            class="font-anton text-5xl lg:text-6xl text-transparent [-webkit-text-stroke:1px_white]"
            >04</span
          >
          <span class="uppercase text-yellow-400 text-2xl lg:text-3xl font-anton leading-tight"
            >results</span
          >
        </div>

        <!-- description -->
        <span
          class="text-white text-center md:text-start text-3xl lg:text-4xl leading-tight uppercase font-anton"
          >scale the success</span
        >
      </div>
    </div>
  </section>
</template>
