import BaseAPIService from '@/@core/BaseAPIService'
import type { APIResponse } from '@/types/APIResponse'
import type { State } from '@/types/country/state/State'

export default class StateService extends BaseAPIService {
  constructor() {
    super('api')
  }

  async getStateByCountry(countryId: string) {
    return this.get<APIResponse<State[]>>(`state/${countryId}/all`)
  }
}
