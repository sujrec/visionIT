import { defineStore } from 'pinia'
import type { Notice } from '@/types/notice/notice'
const STORAGE_KEY = 'notice'

export const useNoticeStore = defineStore('notice', {
  state: () => ({
    items: [] as Notice[],
  }),
  actions: {
    load() {
      const raw = localStorage.getItem(STORAGE_KEY)
      this.items = raw ? JSON.parse(raw) : []
    },
    save() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items))
    },
    create(n: Notice) {
      this.items.unshift(n) // newest first
      this.save()
    },
    update(n: Notice) {
      const i = this.items.findIndex(it => it.id === n.id)
      if (i !== -1) {
        this.items[i] = n
        this.save()
      }
    },
    remove(id: string) {
      this.items = this.items.filter(it => it.id !== id)
      this.save()
    },
  },
})
