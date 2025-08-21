import { defineStore } from 'pinia'
import type { Testimonial } from '@/types/testimonial/testimonial'

export const useTestimonialStore = defineStore('testimonial', {
  state: () => ({
    items: [] as Testimonial[],
  }),

  actions: {
    load() {
      const data = localStorage.getItem('testimonials')
      this.items = data ? JSON.parse(data) : []
    },
    save() {
      localStorage.setItem('testimonials', JSON.stringify(this.items))
    },
    create(item: Testimonial) {
      this.items.push(item)
      this.save()
    },
    update(item: Testimonial) {
      const i = this.items.findIndex(it => it.id === item.id)
      if (i !== -1) this.items[i] = item
      this.save()
    },
    remove(id: string) {
      this.items = this.items.filter(it => it.id !== id)
      this.save()
    },
  },
})
