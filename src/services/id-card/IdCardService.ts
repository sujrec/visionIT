import ApiService from "@/core/services/ApiService";

const apiService = ApiService;

export default class IdCardService {
  #api = null;
  constructor() {
    // @ts-ignore
    this.#api = "admin/id-card";
  }

  paginate(data = {}, index = 1) {
    let url = `${this.#api}`;
    if (index != null) url = `${url}?page=${index}`;
    const param = {
      params: data,
    };
    return apiService.query(url, param);
  }

  store(data: any) {
    const url = `${this.#api}`;
    return apiService.post(url, data);
  }
}
