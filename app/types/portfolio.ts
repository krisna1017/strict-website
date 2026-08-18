export interface Portfolio {
  id: number

  title: string

  category: string

  image: string

  slug: string

  client?: string

  projectDuration?: string

  industry?: string

  projectUrl?: string

  description?: string

  featured?: boolean

  cta?: boolean
}
