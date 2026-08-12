export const useService = () => {
  const getServices = () => {
    return useFetch('/api/services')
  }

  const getLatestServices = () => {
    return useFetch('/api/services/latest')
  }

  const getService = (slug: string) => {
    return useFetch(`/api/services/${slug}`)
  }

  return {
    getServices,
    getLatestServices,
    getService,
  }
}
