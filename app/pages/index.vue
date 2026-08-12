<script setup lang="ts">
import AboutSection from '~/components/shared/AboutSection.vue'
import HeroSection from '~/components/home/HeroSection.vue'
import OurTeamSection from '~/components/shared/OurTeamSection.vue'
import ProcessSection from '~/components/shared/ProcessSection.vue'
import WhatWeDoSection from '~/components/shared/WhatWeDoSection.vue'
import { useBlog } from '~/composables/useBlog'
import { usePortfolio } from '~/composables/usePortfolio'
import { useService } from '~/composables/useService'

const { getLatestBlogs } = useBlog()
const { data: blogs } = await getLatestBlogs()

const { getLatestPortfolio } = usePortfolio()
const { data: portfolios } = await getLatestPortfolio()

const { getLatestServices } = useService()
const { data: services } = await getLatestServices()
</script>

<template>
  <HeroSection />
  <ServiceSection :services="services ?? []" />
  <AboutSection />
  <WhatWeDoSection />
  <PortfolioSection :portfolios="portfolios ?? []" />
  <OurTeamSection />
  <ProcessSection />
  <BlogSection :blogs="blogs ?? []" />
</template>
