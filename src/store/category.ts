import { defineStore } from 'pinia'
import type { Category } from '@/types/category/Category'
const STORAGE_KEY = 'category'

export const useCategoryStore = defineStore('category', {
  state: () => ({
    items: [] as Category[],
  }),
  actions: {
    load() {
      const raw = localStorage.getItem(STORAGE_KEY)
      this.items = raw ? JSON.parse(raw) : []
    },
    save() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items))
    },
    create(c: Category) {
      this.items.unshift(c)
      this.save()
    },
    update(c: Category) {
      const i = this.items.findIndex(it => it.id === c.id)
      if (i !== -1) {
        this.items[i] = c
        this.save()
      }
    },
    remove(id: string) {
      this.items = this.items.filter(it => it.id !== id)
      this.save()
    },
  },
})
