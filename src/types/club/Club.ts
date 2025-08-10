import type { Imagepath } from '@/types/filepath'

export interface Club {
  unique_identifier: string
  name: string
  logo: string
  description: string
  email: string
  address_line_1: string
  address_line_2: string | null
  image_file: [] | null
  country_id: string
  state_id: string
  city_id: string
  municipality_id: string
  ward_no: number
  zipcode: number
  phone: number
  facebook: string
  twitter: string
  instagram: string
  linkedin: string
  youtube: string
  date_active_from: Date
  is_active: boolean
}

export interface ClubView extends Club {
  id: string
  full_address: string | null
  logo_path: Imagepath | null
}
