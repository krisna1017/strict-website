export const usePortfolio = () => {
  const getPortfolios = () => useFetch('/api/portfolio')

  const getLatestPortfolio = () => useFetch('/api/portfolio/latest')

  const getPortfolio = (slug: string) => useFetch(`/api/portfolio/${slug}`)

  return {
    getPortfolios,

    getLatestPortfolio,

    getPortfolio,
  }
}
