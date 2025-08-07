import type { Imagepath } from '@/types/filepath'

export interface SiteSetting {
  phone: string
  email: string
  website: string
  address: string
  map_url: string
  zoom_link: string
  copy_right_text: string
  terms_condition: string
  facebook: string
  twitter: string
  youtube: string
  instagram: string
  linkedin: string
  tiktok: string
  pinterest: string
  viber: string
  whatsapp: string
  tagline: string
  payment_gateways: any[] | null
  fav_icon: string
  logo: string
  app_logo: string
  slogan: string
  login_bg_image: string
  login_bg_color: string
  primary_color: string
  secondary_color: string
  colors_variables: any[]
  date_format: string
  tax_percentage: string
  pan_no: string
  vat_no: string
  address_type: string
  display_storage: boolean
  display_smtp_setting: boolean
  email_logo_image: string
}

export interface SiteSettingView extends SiteSetting {
  id: string
  display_name: string
  full_name: string
  full_address: string | null
  fav_icon_path: Imagepath | null
  app_logo_path: Imagepath | null
  logo_path: Imagepath | null
  login_bg_path: Imagepath | null
  background_intmember_path: Imagepath | null
  footer_logo_path: Imagepath | null
  email_logo_path: Imagepath | null
}
