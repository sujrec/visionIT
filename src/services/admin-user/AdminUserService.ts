import ApiService from '@/core/services/ApiService'

const apiService = ApiService

export default class AdminUserService {
  #api = null
  constructor() {
    // @ts-expect-error
    this.#api = 'admin/admin-user'
  }

  paginate(data = {}, index = null) {
    let url = `${this.#api}`
    if (index != null)
      url = `${url}?page=${index}`

    const param = {
      params: data,
    }

    return apiService.query(url, param)
  }

  show(id: any) {
    const url = `${this.#api}/${id}`

    return apiService.get(url)
  }

  create(data: any) {
    const url = `${this.#api}`

    return apiService.post(url, data)
  }

  update(id: any, data: any) {
    const url = `${this.#api}/${id}`

    return apiService.post(url, data)
  }

  delete(id: any) {
    const url = `${this.#api}/${id}`

    return apiService.delete(url)
  }
}
