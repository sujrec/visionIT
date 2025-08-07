import BaseAPIService from '@/@core/BaseAPIService'
import type { APIResponse } from '@/types/APIResponse'
import type { Municipality } from '@/types/country/municipality/Municipality'

export default class MunicipalityService extends BaseAPIService {
  constructor() {
    super('api')
  }

  async getMunicipalityByCity(cityId: string) {
    return this.get<APIResponse<Municipality[]>>(`municipality/${cityId}/all`)
  }
}
