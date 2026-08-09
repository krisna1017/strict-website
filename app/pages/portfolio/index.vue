<script setup>
const { getPortfolios } = usePortfolio()

const { data: portfolios } = await getPortfolios()
</script>

<template>
  <PortfolioHeader />

  <PortfolioGrid :portfolios="portfolios ?? []" />
</template>
