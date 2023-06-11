import ApiService from "@/core/services/ApiService";

const apiService = ApiService;

export default class BlogCategoryService {
  #api = null;
  constructor() {
    // @ts-ignore
    this.#api = "admin/blog-category";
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

  store(data) {
    const url = `${this.#api}`;
    return apiService.post(url, data);
  }

  update(id, data) {
    const url = `${this.#api}/${id}`;
    return apiService.put(url, data);
  }

  delete(id) {
    const url = `${this.#api}/${id}`;
    return apiService.delete(url);
  }

  getAllActive() {
    const url = `${this.#api}/get/active`;
    return apiService.get(url);
  }
}
