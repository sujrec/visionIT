import ApiService from "@/core/services/ApiService";

const apiService = ApiService;
const apiURL = import.meta.env.VITE_APP_API_URL;

export default class TemplateService {
  #api = null;
  constructor() {
    // @ts-ignore
    this.#api = "admin/template";
  }

  paginate(data = {}, index = 1) {
    let url = `${this.#api}`;
    if (index != null) url = `${url}?page=${index}`;
    const param = {
      params: data,
    };
    return apiService.query(url, param);
  }

  show(id: any) {
    const url = `${this.#api}/${id}`;
    return apiService.get(url);
  }

  store(data: any) {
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

  setAsDefault(id: number, type: string) {
    const url = `${this.#api}/${id}/get/${type}/set-default`;
    return apiService.post(url);
  }

  previewDemoIDCard(id: any) {
    const url = `${apiURL}/admin/template/${id}/preview/demo`;
    window.open(url, "_blank");
  }
}
