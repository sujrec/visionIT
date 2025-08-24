import { defineStore } from 'pinia'
import type { Setting } from '@/types/setting/setting'
const STORAGE_KEY = 'site_settings'

const blank = (): Setting => ({
  company_name: '',
  tagline: '',
  slogan: '',
  logo: '',
  footer_logo: '',
  app_logo: '',
  email_logo_image: '',
  fav_icon: '',

  phone: '',
  email: '',
  website: '',
  address: '',
  map_url: '',
  whatsapp: '',
  viber: '',
  facebook: '',
  instagram: '',
  youtube: '',
  twitter: '',
  linkedin: '',
  tiktok: '',
  pininterest: '',

  copy_right_text: `© ${new Date().getFullYear()} Your Company. All rights reserved.`,
  terms_condition: '',
  enable_cookies: false,
  cookie_consent_text: 'We use cookies to improve your experience.',
  date_format: 'YYYY-MM-DD',
  pan_no: '',
  vat_no: '',
  vat_number: '',

  storage_type: 'local',
  storage_endpoint: '',
  storage_access_key: '',
  storage_secret_key: '',
  storage_region: '',
  storage_bucket_name: '',
  storage_url: '',

  recaptcha_site_key: '',
  recaptcha_secret_key: '',

  mail_driver: 'smtp',
  mail_host: '',
  mail_port: 587,
  mail_user_name: '',
  mail_password: '',
  mail_encryption: 'tls',
  mail_sender_name: '',
  mail_sender_address: '',

  _updatedAt: new Date().toISOString(),
})

export const useSettingStore = defineStore('Setting', {
  state: () => ({
    item: null as Setting | null,
  }),
  actions: {
    load() {
      const raw = localStorage.getItem(STORAGE_KEY)
      const data: Setting = raw ? JSON.parse(raw) : blank()

      // --- small normalization (VAT duplicate)
      if (!data.vat_no && data.vat_number) data.vat_no = data.vat_number
      if (!data.vat_number && data.vat_no) data.vat_number = data.vat_no

      this.item = data
    },
    save(next: Setting) {
      next._updatedAt = new Date().toISOString()
      this.item = next
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    },
    patch(partial: Partial<Setting>) {
      if (!this.item) this.item = blank()
      const merged: Setting = { ...this.item, ...partial, _updatedAt: new Date().toISOString() }
      this.save(merged)
    },
    reset() {
      const fresh = blank()
      this.save(fresh)
    },
  },
})
