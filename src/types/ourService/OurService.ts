export interface OurService {
  id: string
  title: string
  slug: string // URL id, e.g., "cctv-installation"
  summary: string
  details: string
  imageUrl?: string
  isFeatured: boolean
  isActive: boolean
  createdAt: string
  updatedAt: string
}
