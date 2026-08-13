<script setup lang="ts">
import { services } from '~~/server/data/services'
import PageHero from '~/components/shared/PageHero.vue'
import ServiceDetail from '~/components/service/ServiceDetail.vue'

const route = useRoute()

const slug = String(route.params.slug)

const currentService = services.find((service) => service.slug === slug)

if (!currentService) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Service tidak ditemukan',
  })
}

const normalizedService = {
  ...currentService,
  variant: currentService.variant === 'blue' ? 'blue' : 'dark',
}

const otherServices = services.filter((service) => service.slug !== slug)

useHead({
  title: normalizedService.title,
})
</script>

<template>
  <main>
    <PageHero :data="normalizedService" />

    <ServiceDetail :service="normalizedService" :other-services="otherServices" />
  </main>
</template>
