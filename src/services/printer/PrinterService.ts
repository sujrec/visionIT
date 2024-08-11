import ApiService from "@/core/services/ApiService";

const apiService = ApiService;

export default class PrinterService {
  #api = null;
  constructor() {
    // @ts-ignore
    this.#api = "admin/printer";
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

  update(id: number, data: any) {
    const url = `${this.#api}/${id}`;
    return apiService.put(url, data);
  }

  delete(id: number) {
    const url = `${this.#api}/${id}`;
    return apiService.delete(url);
  }

  getAllDefaultPrinter() {
    const url = `${this.#api}/get/default-printer`;
    return apiService.get(url);
  }
}
