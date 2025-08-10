import BaseAPIService from '@/@core/BaseAPIService'
import type { APIPaginateResponse, APIResponse, APIResponseWithMessage } from '@/types/APIResponse'
import type { ClubView } from '@/types/club/Club'

export default class ClubService extends BaseAPIService {
  constructor() {
    super('club')
  }

  async paginate(index: number, data: any) {
    return this.query<APIPaginateResponse<ClubView[]>>(`club?page=${index}`, { params: data })
  }

  async store(data: any) {
    return this.post<APIResponseWithMessage>(data, 'club')
  }

  async show(id: string) {
    return this.get<APIResponse<ClubView>>(`club/${id}`)
  }

  async update(id: string, data: any) {
    return this.post<APIResponseWithMessage>(data, `club/${id}`)
  }

  async destroy(id: string) {
    return this.delete<APIResponseWithMessage>(`club/${id}`)
  }
}
