import ApiService from "@/core/services/ApiService";

const apiService = ApiService;

export default class SiteSettingService {
  #api = null;
  constructor() {
    // @ts-ignore
    this.#api = "admin/site-setting";
  }

  getSiteSetting() {
    const url = `${this.#api}`;
    return apiService.get(url);
  }

  createOrUpdate(data: any) {
    const url = `${this.#api}`;
    return apiService.post(url, data);
  }

  testStorage(data: any) {
    const url = `${this.#api}/test/aws`;
    return apiService.post(url, data);
  }

  testEmail(data: any) {
    const url = `${this.#api}/test/email`;
    return apiService.post(url, data);
  }
}
