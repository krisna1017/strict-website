<template>
  <div class="break-inside-avoid bg-secondary-0 text-white px-8 py-6">
    <h2 class="text-[42px] md:text-[76px] font-anton uppercase leading-none">Our Work Speaks</h2>
    <div class="flex max-w-full justify-between">
      <h2 class="text-[42px] md:text-7xl font-anton uppercase min-w-48 md:min-w-72 leading-none">
        For Itself
      </h2>

      <p class="text-neutral-300 text-[10px] md:text-sm text-justify ml-[-10px] md:ml-4">
        From startups to global brands, we've created impactful experiences.
      </p>
    </div>

    <NuxtLink to="/portfolio">
      <button
        class="mt-4 border-2 border-yellow-400 px-6 py-3 flex items-center gap-2 uppercase font-anton text-sm tracking-widest"
      >
        View All Portfolio
        <div
          class="flex items-center justify-center w-4 h-4 rounded-full bg-white text-secondary-0"
        >
          <Icon name="oui:arrow-right" size="12px" />
        </div>
      </button>
    </NuxtLink>
  </div>
</template>
