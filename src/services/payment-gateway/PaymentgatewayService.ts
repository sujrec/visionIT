import ApiService from "../../../../../homestay/app/src/core/services/ApiService";

const apiService = ApiService;

export default class PaymentgatewayService {
  #api = null;
  constructor() {
    // @ts-ignore
    this.#api = "admin/payment-gateway-setting";
  }

  getPaymentGateways() {
    const url = `${this.#api}`;
    return apiService.get(url);
  }

  store(data: {}) {
    const url = `${this.#api}`;
    return apiService.post(url, data);
  }

  update(id: number, data: {}) {
    const url = `${this.#api}/${id}`;
    return apiService.post(url, data);
  }
}
