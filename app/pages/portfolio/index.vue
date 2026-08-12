<script setup>
import PageHero from '~/components/shared/PageHero.vue'
const { data: hero, error } = await usePageHero('portfolio')

const { getPortfolios } = usePortfolio()

const { data: portfolios } = await getPortfolios()
</script>

<template>
  <main>
    <PageHero v-if="hero" :data="hero" />

    <section class="py-16 bg-neutral-0">
      <div class="max-w-7xl mx-auto px-4 lg:px-8">
        <div class="grid lg:grid-cols-12 gap-x-8 gap-4 mb-8 md:mb-0 items-start">
          <div class="col-span-12 lg:col-span-2 flex gap-3">
            <Icon name="streamline:star-2-solid" size="30px" class="bg-semantic-0" />
            <p class="uppercase font-anton text-xl flex items-center gap-2">Our Work</p>
          </div>
          <div class="col-span-12 lg:col-span-6 lg:col-start-3">
            <h2 class="text-3xl lg:text-7xl uppercase font-anton">
              transforming ideas <span class="md:hidden">into</span>
              <span class="text-3xl block md:hidden uppercase">memorable brand experiences</span>
            </h2>
          </div>
          <div class="col-span-12 lg:col-span-4 lg::col-start-9">
            <p class="text-neutral-600 leading-2">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Porro illum odit modi dolor
              facilis deserunt voluptatem suscipit nulla amet neque!
            </p>
          </div>
          <div class="hidden md:block lg:col-span-8 lg:row-start-2">
            <h2 class="text-5xl lg:text-7xl uppercase font-anton">into memorable brand</h2>
          </div>
          <div class="hidden md:block lg:col-span-4 lg:col-start-9 lg:row-start-2">
            <button
              class="border-2 border-primary-0 px-6 py-2 flex items-center gap-2 uppercase font-anton tracking-widest hover:bg-primary-0 hover:text-neutral-0 transition duration-300"
            >
              contact us
              <div
                class="flex items-center justify-center w-4 h-4 rounded-full bg-secondary-0 text-white hover:bg-neutral-0 hover:text-secondary-0 transition duration-300"
              >
                <Icon name="oui:arrow-right" size="12px" />
              </div>
            </button>
          </div>
          <div class="lg:col-span-12 lg:row-start-3">
            <h2 class="text-5xl lg:text-7xl uppercase font-anton hidden md:block">experiences</h2>
          </div>
        </div>

        <div class="flex flex-wrap lg:items-start gap-8">
          <PortfolioGrid :portfolios="portfolios ?? []" />
        </div>
      </div>
    </section>
  </main>
</template>
