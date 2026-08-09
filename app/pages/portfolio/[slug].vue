<script setup lang="ts">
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
  <PortfolioDetail :portfolio="portfolio" />
</template>
