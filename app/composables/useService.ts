export const useService = () => {
  const getServices = () => useFetch('/api/services')

  const getLatestServices = () => useFetch('/api/services/latest')

  const getService = (slug: string) => useFetch(`/api/services/${slug}`)

  return {
    getServices,
    getLatestServices,
    getService,
  }
}
