import { defineStore } from 'pinia'
import type { BlogCategory } from '@/types/blogcat/BlogCat'

const STORAGE_KEY = 'blog-categories'

export const useBlogCategoryStore = defineStore('blogCategory', {
  state: () => ({
    categories: [] as BlogCategory[],
    page: 1,
    limit: 10,
    total: 0,
    q: '',
  }),
  getters: {
    paged(state): BlogCategory[] {
      const start = (state.page - 1) * state.limit
      return state.categories
        .filter(c =>
          state.q
            ? c.name.toLowerCase().includes(state.q.toLowerCase()) ||
              c.description?.toLowerCase().includes(state.q.toLowerCase())
            : true,
        )
        .slice(start, start + state.limit)
    },
  },
  actions: {
  init() {
    const saved = localStorage.getItem('blogcat')
    this.categories = saved ? JSON.parse(saved) : []
  },
  save() {
    localStorage.setItem('blogcat', JSON.stringify(this.categories))
  },
  create(cat: BlogCategory) {
    this.categories.push(cat)
    this.save()
  },
  update(cat: BlogCategory) {
    const idx = this.categories.findIndex(c => c.id === cat.id)
    if (idx !== -1) {
      this.categories[idx] = { ...this.categories[idx], ...cat }
      this.save()
    }
  },
  remove(id: string) {
    this.categories = this.categories.filter(c => c.id !== id)
    this.save()
  },
}

})
