import ApiService from "@/core/services/ApiService";

const apiService = ApiService;

export default class PaymentGatewayService {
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
