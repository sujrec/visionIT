export interface Product {
  id: string
  name: string
  description: string
  price: number
  stock: number
  categoryId: string
  imageUrl?: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}
