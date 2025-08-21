import { defineStore } from 'pinia'
import type { Product } from '@/types/product/product'
const STORAGE_KEY = 'product'

export const useProductStore = defineStore('product', {
  state: () => ({
    items: [] as Product[],
  }),
  actions: {
    load() {
      const raw = localStorage.getItem(STORAGE_KEY)
      this.items = raw ? JSON.parse(raw) : []
    },
    save() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items))
    },
    create(p: Product) {
      this.items.unshift(p) // newest first
      this.save()
    },
    update(p: Product) {
      const i = this.items.findIndex(it => it.id === p.id)
      if (i !== -1) {
        this.items[i] = p
        this.save()
      }
    },
    remove(id: string) {
      this.items = this.items.filter(it => it.id !== id)
      this.save()
    },
  },
})
