<template>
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
          >creativity meets strategy</span
        >
      </div>
      <div class="get-started col-span-12 lg:col-span-6 row-span-2 md:pt-4 space-y-4">
        <p class="text-justify">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga distinctio qui dolore
          necessitatibus itaque libero laudantium veniam ad deleniti obcaecati quisquam, voluptate
          eum nostrum, temporibus repellendus harum iure commodi enim.
        </p>
        <button
          class="bg-transparent text-black font-anton border-2 border-primary-0 font-regular uppercase text-[16px] tracking-wider py-2 px-6 flex items-center gap-2 hover:bg-primary-0 hover:text-neutral-0 transition duration-300"
        >
          about us
          <div
            class="flex items-center justify-center w-4 h-4 rounded-full bg-secondary-0 text-white hover:bg-neutral-0 hover:text-secondary-0 transition duration-300"
          >
            <Icon name="oui:arrow-right" size="12px" />
          </div>
        </button>
      </div>
    </div>
    <div class="grid grid-cols-12 gap-4 max-w-7xl mx-auto px-4 md:px-8">
      <!-- Service items will be added here -->
      <!-- 1 -->
      <div
        class="h-[195px] lg:h-[320px] col-span-6 lg:col-span-3 flex flex-col justify-between bg-[#0000C8] py-4 px-4 lg:py-8 lg:px-6"
      >
        <!-- top -->
        <div class="flex justify-between items-center">
          <Icon
            name="mage:light-bulb"
            class="text-white w-[40px] h-[40px] lg:w-[80px] lg:h-[80px]"
          />
          <span class="uppercase text-yellow-400 text-[16px] md:text-3xl font-anton leading-tight"
            >creativity</span
          >
        </div>

        <!-- description -->
        <span
          class="text-white text-2xl lg:text-4xl uppercase font-anton leading-tight tracking-wide"
          >think beyond limits</span
        >
      </div>

      <!-- 2 -->
      <div
        class="h-[195px] lg:h-[320px] col-span-6 lg:col-span-3 flex flex-col justify-between bg-[#37383A] py-4 px-4 lg:py-8 lg:px-6"
      >
        <!-- top -->
        <div class="flex justify-between items-center">
          <Icon
            name="qlementine-icons:target-16"
            class="text-white w-[32px] h-[32px] lg:w-[80px] lg:h-[80px]"
          />
          <span class="uppercase text-yellow-400 md:text-3xl font-anton leading-tight"
            >srategy</span
          >
        </div>

        <!-- description -->
        <span
          class="text-white text-2xl lg:text-4xl uppercase font-anton leading-tight tracking-wide"
          >create with purpose</span
        >
      </div>

      <!-- 3 -->
      <div
        class="h-[195px] lg:h-[320px] col-span-6 lg:col-span-3 flex flex-col justify-between bg-[#37383A] py-4 px-4 lg:py-8 lg:px-6"
      >
        <!-- top -->
        <div class="flex justify-between items-center">
          <Icon
            name="clarity:lightning-line"
            class="text-white w-[40px] h-[40px] lg:w-[80px] lg:h-[80px]"
          />
          <span class="uppercase text-yellow-400 md:text-3xl font-anton leading-tight"
            >innovative</span
          >
        </div>

        <!-- description -->
        <span
          class="text-white text-2xl lg:text-4xl uppercase font-anton leading-tight tracking-wide"
          >embrace the future</span
        >
      </div>

      <!-- 4 -->
      <div
        class="h-[195px] lg:h-[320px] col-span-6 lg:col-span-3 flex flex-col justify-between bg-[#0000C8] py-4 px-4 lg:py-8 lg:px-6"
      >
        <!-- top -->
        <div class="flex justify-between items-center">
          <Icon
            name="bitcoin-icons:node-0-connections-filled"
            class="text-white w-[40px] h-[40px] lg:w-[80px] lg:h-[80px]"
          />
          <span class="uppercase text-yellow-400 md:text-3xl font-anton leading-tight"
            >colaboration</span
          >
        </div>

        <!-- description -->
        <span
          class="text-white text-2xl lg:text-4xl uppercase font-anton leading-tight tracking-wide"
          >grow together</span
        >
      </div>
    </div>
  </section>
</template>
