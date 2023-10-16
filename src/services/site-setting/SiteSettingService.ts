import ApiService from "../../../../../homestay/app/src/core/services/ApiService";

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
  createOrUpdate(data) {
    const url = `${this.#api}`;
    return apiService.post(url, data);
  }
}
