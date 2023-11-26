import ApiService from "@/core/services/ApiService";

const apiService = ApiService;

export default class MunicipalityWardService {
  #api = null;

  constructor() {
    // @ts-ignore
    this.#api = "admin/ward";
  }

  getWardByMunicipality(municipalityId: number) {
    const url = `${this.#api}/get/${municipalityId}/all`;
    return apiService.get(url);
  }
}
