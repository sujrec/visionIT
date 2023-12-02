import ApiService from "@/core/services/ApiService";

const apiService = ApiService;

export default class CountryService {
  #api = null;
  constructor() {
    // @ts-ignore
    this.#api = "admin/country";
  }

  paginate(data = {}, index = null) {
    let url = `${this.#api}`;
    if (index != null) url = `${url}?page=${index}`;
    const param = {
      params: data,
    };
    return apiService.query(url, param);
  }

  show(id: number) {
    const url = `${this.#api}/${id}`;
    return apiService.get(url);
  }

  store(data: any) {
    const url = `${this.#api}`;
    return apiService.post(url, data);
  }

  update(id: number, data: any) {
    const url = `${this.#api}/${id}`;
    return apiService.post(url, data);
  }

  delete(id: number) {
    const url = `${this.#api}/${id}`;
    return apiService.delete(url);
  }

  getAllOperatingCountry() {
    const url = `${this.#api}/get/operating`;
    return apiService.get(url);
  }
  toggleIsOperating(id: number) {
    const url = `${this.#api}/${id}/operating/toggle`;
    return apiService.get(url);
  }
}
