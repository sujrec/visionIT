import BaseAPIService from '@/@core/BaseAPIService'
import type { APIResponse } from '@/types/APIResponse'
import type { SiteSetting, SiteSettingView } from '@/types/site-setting/SiteSetting'

export default class SiteSettingService extends BaseAPIService {
  #api = null
  constructor() {
    super('admin')
  }

  async getSiteSetting() {
    return this.get<APIResponse<SiteSettingView>>('site-setting')
  }

  async createOrUpdate(data: SiteSetting) {
    return this.post<APIResponse<SiteSettingView>>('site-setting', data)
  }

  async testStorage(data: any) {
    return this.post<APIResponse<SiteSettingView>>('test/aws', data)
  }

  async testEmail(data: any) {
    return this.post<APIResponse<SiteSettingView>>('test/email', data)
  }
}
