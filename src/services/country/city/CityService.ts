import BaseAPIService from '@/@core/BaseAPIService'
import type { APIResponse } from '@/types/APIResponse'
import type { City } from '@/types/country/city/City'

export default class StateService extends BaseAPIService {
  constructor() {
    super('api')
  }

  async getCityByState(stateId: string) {
    return this.get<APIResponse<City[]>>(`city/${stateId}/all`)
  }
}
