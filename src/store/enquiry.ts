import { defineStore } from 'pinia'
import type { Enquiry } from '@/types/enquries/Enquiry'

const STORAGE_KEY = 'enquiries' // mock source for now

// Demo fallback so table isn't empty on first run
const demo: Enquiry[] = [
  {
    id: crypto.randomUUID(),
    first_name: 'Sita',
    last_name: 'Sharma',
    phone: '98XXXXXXX1',
    email: 'sita@example.com',
    subject: '6-camera PoE setup',
    message: 'Need 6 cameras for a 2-storey home in Baneshwor.',
    created_at: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    first_name: 'Raj',
    last_name: 'Khadka',
    phone: '98XXXXXXX2',
    email: 'raj@example.com',
    subject: 'DVR repair',
    message: 'DVR not recording since last week. Please advise.',
    created_at: new Date().toISOString(),
  },
]

export const useEnquiryStore = defineStore('enquiry', {
  state: () => ({
    items: [] as Enquiry[],
    loading: false as boolean,
    error: null as string | null,
  }),
  actions: {
    async load() {
      this.loading = true
      this.error = null
      try {
        // 👉 MOCK GET (localStorage for now)
        const raw = localStorage.getItem(STORAGE_KEY)
        this.items = raw ? JSON.parse(raw) : demo

        // --- WHEN API IS READY, replace above with:
        // const res = await fetch('/api/enquiries')            // adjust base url
        // if (!res.ok) throw new Error('Failed to fetch enquiries')
        // this.items = await res.json()
      } catch (e: any) {
        this.error = e?.message ?? 'Failed to load enquiries'
      } finally {
        this.loading = false
      }
    },
  },
})
