import { defineStore } from 'pinia'
import type { User } from '@/types/user/user'

export const useUserStore = defineStore('user', {
  state: () => ({
    items: [] as User[],
  }),
  actions: {
    load() {
    },
    update(user: User) {
      const index = this.items.findIndex(u => u.id === user.id)
      if (index !== -1) this.items[index] = user
    },
    remove(id: string) {
      this.items = this.items.filter(u => u.id !== id)
    },
    
    create(user: User) {
      this.items.push(user)
    },
  },
})
