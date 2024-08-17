import ApiService from "@/core/services/ApiService";

const apiService = ApiService;

export default class DonorService {
  #api = null;
  constructor() {
    // @ts-ignore
    this.#api = "admin/donation";
  }

  paginate(donationId: any, data: any = {}, index: Number = 1) {
    let url = `${this.#api}/${donationId}/donor`;
    if (index != null) url = `${url}?page=${index}`;
    const param = {
      params: data,
    };
    return apiService.query(url, param);
  }

  show(donationId: any, id: any) {
    const url = `${this.#api}/${donationId}/donor/${id}`;
    return apiService.get(url);
  }

  store(donationId: any, data: any) {
    const url = `${this.#api}/${donationId}/donor`;
    return apiService.post(url, data);
  }

  update(donationId: any, id: any, data: any) {
    const url = `${this.#api}/${donationId}/donor/${id}`;
    return apiService.post(url, data);
  }

  delete(donationId: any, id: any) {
    const url = `${this.#api}/${donationId}/donor/${id}`;
    return apiService.delete(url);
  }
}
