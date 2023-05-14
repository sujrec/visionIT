import ApiService from "@/core/services/ApiService";

const apiService = ApiService;

export default class FaqCategoryService {
  #api = null;
  constructor() {
    // @ts-ignore
    this.#api = "admin/faq-category";
  }

  paginate(data = {}, index = null) {
    let url = `${this.#api}`;
    if (index != null) url = `${url}?page=${index}`;
    const param = {
      params: data,
    };
    return apiService.query(url, param);
  }

  show(id) {
    const url = `${this.#api}/${id}`;
    return apiService.get(url);
  }

  create(data) {
    const url = `${this.#api}`;
    return apiService.post(url, data);
  }

  update(id, data) {
    const url = `${this.#api}/${id}`;
    return apiService.post(url, data);
  }

  delete(id) {
    const url = `${this.#api}/${id}`;
    return apiService.delete(url);
  }

  getParent() {
    const url = `${this.#api}/get/all`;
    return apiService.get(url);
  }
}
