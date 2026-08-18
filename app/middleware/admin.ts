export default defineNuxtRouteMiddleware(async () => {
  const { data, error } = await useFetch('/api/auth/me', {
    credentials: 'include',
  })

  if (error.value || !data.value?.user) {
    return navigateTo('/admin/login')
  }

  if (data.value.user.role !== 'ADMIN') {
    return navigateTo('/admin/login')
  }
})
