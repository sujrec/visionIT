import ApiService from "@/core/services/ApiService";

const apiService = ApiService;

export default class DonationService {
  #api = null;
  constructor() {
    // @ts-ignore
    this.#api = "admin/donation";
  }

  paginate(data: any = {}, index: Number = 1) {
    let url = `${this.#api}`;
    if (index != null) url = `${url}?page=${index}`;
    const param = {
      params: data,
    };
    return apiService.query(url, param);
  }

  all() {
    const url = `${this.#api}/get/all`;
    return apiService.get(url);
  }

  sort(data: any) {
    const url = `${this.#api}/get/sort`;
    return apiService.post(url, data);
  }

  show(id: any) {
    const url = `${this.#api}/${id}`;
    return apiService.get(url);
  }

  create(data: any) {
    const url = `${this.#api}`;
    return apiService.post(url, data);
  }

  update(id: any, data: any) {
    const url = `${this.#api}/${id}`;
    return apiService.post(url, data);
  }

  delete(id: any) {
    const url = `${this.#api}/${id}`;
    return apiService.delete(url);
  }
}
