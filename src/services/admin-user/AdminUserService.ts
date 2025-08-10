import BaseAPIService from '@/@core/BaseAPIService'
import type { AdminUserView } from '@/types/admin-user/AdminUser'
import type { APIPaginateResponse, APIResponse, APIResponseWithMessage } from '@/types/APIResponse'

export default class AdminUserService extends BaseAPIService {
  constructor() {
    super('admin')
  }

  async paginate(index: number, data: any) {
    return this.query<APIPaginateResponse<AdminUserView[]>>(`admin-user?page=${index}`, { params: data })
  }

  async store(data: any) {
    return this.post<APIResponseWithMessage>(data, 'user')
  }

  async show(id: string) {
    return this.get<APIResponse<AdminUserView>>(`user/${id}`)
  }

  async update(id: string, data: any) {
    return this.post<APIResponseWithMessage>(data, `admin-user/${id}`)
  }

  async destroy(id: string) {
    return this.delete<APIResponseWithMessage>(`admin-user/${id}`)
  }
}
