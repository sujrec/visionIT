export interface BlogCategory {
  id: string
  name: string
  description: string
  isParent: boolean
  parentId?: string | null
  position: number
  isActive: boolean
}
