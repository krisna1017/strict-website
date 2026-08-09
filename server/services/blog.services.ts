import { blogs } from '../data/blogs'

export const blogService = {
  getAll() {
    return blogs
  },

  getLatest(limit = 3) {
    return blogs.slice(0, limit)
  },

  getBySlug(slug: string) {
    return blogs.find((blog) => blog.slug === slug)
  },
}

// jika database sudah ada bisa gunakan syntax dibawah
// export const blogService = {

//   async getAll() {
//     return await blogRepository.getAll()
//   }

// }
