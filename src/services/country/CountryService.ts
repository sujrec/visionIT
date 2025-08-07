import BaseAPIService from '@/@core/BaseAPIService'
import type { APIResponse } from '@/types/APIResponse'
import type { Country } from '@/types/country/Country'

export default class CountryService extends BaseAPIService {
  constructor() {
    super('api')
  }

  async getAllOperatingCountry() {
    return this.get<APIResponse<Country[]>>('country')
  }
}
