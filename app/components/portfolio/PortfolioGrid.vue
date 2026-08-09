<script setup lang="ts">
import type { Portfolio } from '~/types/portfolio'
defineProps<{
  portfolios: Portfolio[]
}>()
</script>

<template>
  <div class="grid lg:grid-cols-2 gap-10">
    <div class="space-y-10 lg:mt-20 order-2 lg:order-1">
      <template v-for="(portfolio, index) in portfolios" :key="portfolio.id">
        <PortfolioCard v-if="index % 2 === 1" :portfolio="portfolio" />
      </template>

      <PortfolioCTA />
    </div>

    <div class="space-y-10 order-1 lg:order-2">
      <template v-for="(portfolio, index) in portfolios" :key="portfolio.id">
        <PortfolioCard v-if="index % 2 === 0" :portfolio="portfolio" />
      </template>
    </div>
  </div>
</template>
