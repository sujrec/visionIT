//no backend mock

import { defineStore } from 'pinia'
import type { Faq } from '@/types/faq/Faq'

const STORAGE_KEY = 'faq'

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw)
  } catch {
    return []
  }
}
function save(items: Faq[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}

export const useFaqStore = defineStore('faq', {
  state: () => ({
    items: [] as Faq[],
    loading: false,
    q: '',
    page: 1,
    limit: 10,
  }),
  getters: {
    filtered(state) {
      const term = state.q.toLowerCase()
      if (!term) return state.items
      return state.items.filter(i => i.question.toLowerCase().includes(term) || i.answer.toLowerCase().includes(term))
    },
    total(state): number {
      return this.filtered.length
    },
    paged(): Faq[] {
      const start = (this.page - 1) * this.limit
      return this.filtered.slice(start, start + this.limit)
    },
  },
  actions: {
    init(seedIfEmpty = true) {
      const existing = load()
      if (existing.length) {
        this.items = existing

        return
      }
      if (seedIfEmpty) {
        this.items = [
          {
            id: uid(),
            question: 'How do I create a club?',
            answer: 'Go to Clubs → Create and fill the form.',
            isActive: true,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
          {
            id: uid(),
            question: 'Who can see my profile?',
            answer: 'Only admins and managers with permission.',
            isActive: true,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
        ]
        save(this.items)
      }
    },
    create(payload: { question: string; answer: string; isActive: boolean }) {
      const now = new Date().toISOString()
      const item: Faq = { id: uid(), ...payload, createdAt: now, updatedAt: now }
      this.items.unshift(item)
      save(this.items)
    },
    update(id: string, patch: Partial<Pick<Faq, 'question' | 'answer' | 'isActive'>>) {
      const idx = this.items.findIndex(i => i.id === id)
      if (idx < 0) return
      this.items[idx] = { ...this.items[idx], ...patch, updatedAt: new Date().toISOString() }
      save(this.items)
    },
    remove(id: string) {
      this.items = this.items.filter(i => i.id !== id)
      save(this.items)
    },
  },
})
