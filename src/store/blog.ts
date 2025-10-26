import { defineStore } from 'pinia'
import type { Blog } from '@/types/blog/Blog'

export const useBlogStore = defineStore('blog', {
  state: () => ({
    blogs: [] as Blog[],
    page: 1,
    limit: 10,
    total: 0,
    q: '',
  }),

  getters: {
    paged(state): Blog[] {
      const start = (state.page - 1) * state.limit
      return state.blogs
        .filter(b =>
          state.q
            ? b.name.toLowerCase().includes(state.q.toLowerCase()) ||
              b.slug.toLowerCase().includes(state.q.toLowerCase())
            : true,
        )
        .slice(start, start + state.limit)
    },
  },

  actions: {
    async init() {
      this.blogs = [
        {
          id: '1',
          name: 'Demo Blog',
          slug: 'demo-blog',
          description: 'This is a demo blog post.',
          keywords: 'vue, pinia, blog',
          publishDate: new Date().toISOString().substring(0, 10),
          seoTitle: 'Demo SEO Title',
          seoKeyword: 'demo',
          seoDescription: 'Demo SEO description',
          socialShareImage: '',
          socialShareDescription: '',
          categoryId: 'cat-1',
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ]
      this.total = this.blogs.length
    },

    async create(blog: Omit<Blog, 'id' | 'createdAt' | 'updatedAt'>) {
      const newBlog: Blog = {
        ...blog,
        id: String(Date.now()),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      this.blogs.push(newBlog)
      this.total = this.blogs.length
    },

    async update(id: string, blog: Partial<Blog>) {
      const idx = this.blogs.findIndex(b => b.id === id)
      if (idx !== -1) {
        this.blogs[idx] = {
          ...this.blogs[idx],
          ...blog,
          updatedAt: new Date().toISOString(),
        }
      }
    },

    async remove(id: string) {
      this.blogs = this.blogs.filter(b => b.id !== id)
      this.total = this.blogs.length
    },
  },
})
