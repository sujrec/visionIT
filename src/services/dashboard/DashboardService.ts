import ApiService from "@/core/services/ApiService";

const apiService = ApiService;

export default class DashboardService {
  #api = null;
  constructor() {
    // @ts-ignore
    this.#api = "admin/dashboard";
  }

  getAllStats() {
    const url = `${this.#api}/get/stats`;
    return apiService.get(url);
  }
}
