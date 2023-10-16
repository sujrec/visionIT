import ApiService from "../../../../../homestay/app/src/core/services/ApiService";

const apiService = ApiService;

export default class EmailTemplateService {
  #api = null;
  constructor() {
    // @ts-ignore
    this.#api = "admin/email-template";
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

  delete(emailId) {
    const url = `${this.#api}/${emailId}`;
    return apiService.delete(url);
  }
}
