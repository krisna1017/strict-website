import { pageHeroes } from '../data/pageHero'

export const pageHeroService = {
  getByPage(page: string) {
    return pageHeroes[page as keyof typeof pageHeroes]
  },
}
