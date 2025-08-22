import { defineStore } from 'pinia'
import type { OurService } from '@/types/ourService/OurService'
const STORAGE_KEY = 'service'

// Basic slugify helper
function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[\s_]+/g, '-') // spaces/underscores -> hyphen
    .replace(/[^a-z0-9-]/g, '') // keep url-safe
    .replace(/-+/g, '-') // collapse dashes
    .replace(/^-|-$/g, '') // trim ends
}

export const useServiceStore = defineStore('service', {
  state: () => ({
    items: [] as OurService[],
  }),

  actions: {
    load() {
      const raw = localStorage.getItem(STORAGE_KEY)
      this.items = raw ? JSON.parse(raw) : []
    },
    save() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items))
    },

    // Ensure slug is unique among items (excluding optional id)
    ensureUniqueSlug(s: string, excludeId?: string) {
      const base = slugify(s || 'service')
      if (!this.items.some(it => it.slug === base && it.id !== excludeId)) return base

      let i = 2
      while (this.items.some(it => it.slug === `${base}-${i}` && it.id !== excludeId)) i++
      return `${base}-${i}`
    },

    create(payload: OurService) {
      const now = new Date().toISOString()
      const item: OurService = {
        ...payload,
        slug: this.ensureUniqueSlug(payload.slug || payload.title),
        createdAt: payload.createdAt || now,
        updatedAt: now,
      }
      this.items.unshift(item) // newest first
      this.save()
    },

    update(payload: OurService) {
      const i = this.items.findIndex(it => it.id === payload.id)
      if (i === -1) return
      const now = new Date().toISOString()
      const next: OurService = {
        ...payload,
        slug: this.ensureUniqueSlug(payload.slug || payload.title, payload.id),
        updatedAt: now,
      }
      this.items[i] = next
      this.save()
    },

    remove(id: string) {
      this.items = this.items.filter(it => it.id !== id)
      this.save()
    },
  },
})
