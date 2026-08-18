<script setup lang="ts">
import PageHero from '~/components/shared/PageHero.vue'
const route = useRoute()

const { getPortfolio } = usePortfolio()

const { data: portfolio } = await getPortfolio(route.params.slug as string)

if (!portfolio.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Portfolio tidak ditemukan',
  })
}
</script>

<template>
  <PageHero :data="portfolio" />
  <PortfolioDetail :portfolio="portfolio" />
</template>
