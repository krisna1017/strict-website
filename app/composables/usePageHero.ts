export const usePageHero = (page: string) => {
  return useFetch(`/api/page-hero/${page}`)
}
