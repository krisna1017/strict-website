export const useBlog = () => {
  const getBlogs = () => useFetch('/api/blog')

  const getLatestBlogs = () => useFetch('/api/blog/latest')

  const getBlog = (slug: string) => {
    return useFetch(`/api/blog/${slug}`)
  }

  return {
    getBlogs,
    getLatestBlogs,
    getBlog,
  }
}
