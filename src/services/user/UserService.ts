import ApiService from "@/core/services/ApiService";

const apiService = ApiService;
const apiURL = import.meta.env.VITE_APP_API_URL;

export default class UserService {
  #api = null;
  constructor() {
    // @ts-ignore
    this.#api = "admin/user";
  }

  paginate(data = {}, index = 1) {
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
    return apiService.post(url, data);
  }

  delete(userId) {
    const url = `${this.#api}/${userId}`;
    return apiService.delete(url);
  }

}
