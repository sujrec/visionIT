export interface Setting {
  // Branding
  company_name: string
  tagline?: string
  slogan?: string
  logo?: string
  footer_logo?: string
  app_logo?: string
  email_logo_image?: string
  fav_icon?: string

  // Contact & Social
  phone?: string
  email?: string
  website?: string
  address?: string
  map_url?: string
  whatsapp?: string
  viber?: string
  facebook?: string
  instagram?: string
  youtube?: string
  twitter?: string
  linkedin?: string
  tiktok?: string
  pininterest?: string // (backend key as given; label it "Pinterest" in UI)

  // Footer, Legal, Cookies & Formats
  copy_right_text?: string
  terms_condition?: string
  enable_cookies: boolean
  cookie_consent_text?: string
  date_format?: string
  pan_no?: string
  vat_no?: string
  vat_number?: string // duplicate from backend; we’ll unify via UI

  // Storage (sensitive)
  storage_type?: string
  storage_endpoint?: string
  storage_access_key?: string
  storage_secret_key?: string
  storage_region?: string
  storage_bucket_name?: string
  storage_url?: string

  // reCAPTCHA
  recaptcha_site_key?: string // public
  recaptcha_secret_key?: string // secret

  // Mail / SMTP (sensitive)
  mail_driver?: string
  mail_host?: string
  mail_port?: number | string
  mail_user_name?: string
  mail_password?: string // secret
  mail_encryption?: string
  mail_sender_name?: string
  mail_sender_address?: string

  // meta (optional)
  _updatedAt?: string
}
