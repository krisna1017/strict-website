<script setup lang="ts">
import AboutSection from '~/components/home/AboutSection.vue'
import HeroSection from '~/components/home/HeroSection.vue'
import OurTeamSection from '~/components/home/OurTeamSection.vue'
import ProcessSection from '~/components/home/ProcessSection.vue'
import ServiceSection from '~/components/home/ServiceSection.vue'
import WhatWeDoSection from '~/components/home/WhatWeDoSection.vue'
import { useBlog } from '~/composables/useBlog'
import { usePortfolio } from '~/composables/usePortfolio'

const { getLatestBlogs } = useBlog()
const { data: blogs } = await getLatestBlogs()

const { getLatestPortfolio } = usePortfolio()
const { data: portfolios } = await getLatestPortfolio()
</script>

<template>
  <HeroSection />
  <ServiceSection />
  <AboutSection />
  <WhatWeDoSection />
  <PortfolioSection :portfolios="portfolios ?? []" />
  <OurTeamSection />
  <ProcessSection />
  <BlogSection :blogs="blogs ?? []" />
</template>
