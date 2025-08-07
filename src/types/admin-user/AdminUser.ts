import type { Imagepath } from '@/types/filepath'

export interface AdminUser {
  first_name: string
  middle_name: string | null
  last_name: string
  mobile_no: string
  user_type: string
  email: string
  password?: string
  address_line_1: string
  address_line_2: string | null
  image_file: [] | null
  is_added_on_device: boolean
  uid_no: number
  unique_id: number
  is_login_verified: boolean
  is_mfa_enabled: boolean
  is_email_authentication_enabled: boolean
  is_active: boolean
}

export interface AdminUserView extends AdminUser {
  id: string
  token: string
  full_name: string
  user_type_text: string
  symbol_label: string
  image_path: Imagepath
  full_address: string | null
  organisation_name: string | null
  organisation_business_name: string | null
  organisation_business_email: string | null
  formatted_created_at: string
}
export interface MfaAuthenticator extends AdminUserView {
  qrCodeUrl: string
  secret_key: string
}
export interface DeviceSession {
  browser: string
  device: string
  recentActivity: string
  deviceIcon: {
    icon: string
    color: 'primary' | 'secondary' | 'success' | 'danger' | string
  }
}
