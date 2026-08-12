<script setup lang="ts">
const route = useRoute()

const { getService } = useService()

const slug = String(route.params.slug)

const { data: service, error } = await getService(slug)

const currentService = computed(() =>
  Array.isArray(service.value) ? service.value[0] : service.value
)

const normalizedService = computed(() => {
  const value = currentService.value

  if (!value) return null

  return {
    ...value,
    variant: value.variant === 'blue' ? 'blue' : 'dark',
  }
})

if (error.value || !normalizedService.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Service tidak ditemukan',
  })
}

useHead({
  title: normalizedService.value.title,
})
</script>

<template>
  <main v-if="normalizedService" class="min-h-screen bg-[#242526] text-white">
    <ServiceDetail :service="normalizedService" />
  </main>
</template>
