import ApiService from "@/core/services/ApiService";

const apiService = ApiService;

export default class AdminUserLoginService {
  #api = "";

  constructor() {
    this.#api = "admin";
  }

  checkLoginUser(data: any) {
    const url = `${this.#api}/login`;

    return apiService.post(url, data);
  }

  doVerify() {
    const url = `${this.#api}/do-verify`;

    return apiService.get(url);
  }

  logout() {
    const url = `${this.#api}/logout`;

    return apiService.post(url);
  }

  checkVerificationEnabled(data: any) {
    const url = `${this.#api}/check/verification-enabled`;

    return apiService.post(url, data);
  }

  verifyMfaVerificationCode(data: any) {
    const url = `${this.#api}/verify/mfa-verification-code`;

    return apiService.post(url, data);
  }

  verifyEmailVerificationCode(data: any) {
    const url = `${this.#api}/verify/email-verification-code`;

    return apiService.post(url, data);
  }

  requestEmailVerificationCode(data: any) {
    const url = `${this.#api}/request/verification-code`;

    return apiService.post(url, data);
  }
}
