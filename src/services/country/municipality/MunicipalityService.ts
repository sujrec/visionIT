import ApiService from "@/core/services/ApiService";

const apiService = ApiService;

export default class MunicipalityService {
  #api = null;

  constructor() {
    // @ts-ignore
    this.#api = "admin/municipality";
  }

  paginate(data: any, index = null) {
    let url = `${this.#api}`;
    if (index != null) url = `${url}?page=${index}`;
    const param = {
      params: data,
    };
    return apiService.query(url, param);
  }

  create(data: any) {
    const url = `${this.#api}`;
    return apiService.post(url, data);
  }

  update(id: number, data: any) {
    const url = `${this.#api}/${id}`;
    return apiService.put(url, data);
  }

  show(id: number) {
    const url = `${this.#api}/${id}`;
    return apiService.get(url);
  }

  delete(id: number) {
    const url = `${this.#api}/${id}`;
    return apiService.delete(url);
  }

  getMunicipalityByCity(cityId: number) {
    const url = `${this.#api}/get/${cityId}/all`;
    return apiService.get(url);
  }
}
