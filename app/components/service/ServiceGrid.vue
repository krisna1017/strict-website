<script setup lang="ts">
import type { Service } from '~/types/service'

defineProps<{
  services: Service[]
}>()
</script>

<template>
  <div class="grid grid-cols-12 gap-4">
    <ServiceCard
      v-for="(service, index) in services"
      :key="service.id"
      :service="service"
      :index="index"
      class="col-span-12 lg:col-span-4"
    />
  </div>
</template>
