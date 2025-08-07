import ApiService from "@/core/services/ApiService";

const apiService = ApiService;
const apiURL = import.meta.env.VITE_APP_API_URL;

export default class ClubMemberService {
  #api = null;
  constructor() {
    // @ts-ignore
    this.#api = "admin/club";
  }

  paginate(clubId: any, data = {}, index = 1) {
    let url = `${this.#api}/${clubId}/member`;
    if (index != null) url = `${url}?page=${index}`;
    const param = {
      params: data,
    };
    return apiService.query(url, param);
  }

  show(clubId: any, id: any) {
    const url = `${this.#api}/${clubId}/member/${id}`;
    return apiService.get(url);
  }

  store(clubId: any, data: any) {
    const url = `${this.#api}/${clubId}/member`;
    return apiService.post(url, data);
  }

  update(clubId: any, id: number, data: any) {
    const url = `${this.#api}/${clubId}/member/${id}`;
    return apiService.post(url, data);
  }

  delete(clubId: any, id: number) {
    const url = `${this.#api}/${clubId}/member/${id}`;
    return apiService.delete(url);
  }

  exportExcelFile(data: any = {}) {
    let url = `${apiURL}/admin/club/member/export-excel`;
    if (data != null && data != "") {
      const queryString = Object.keys(data)
        .map((key) => {
          return encodeURIComponent(key) + "=" + encodeURIComponent(data[key]);
        })
        .join("&");
      url = url + "?" + queryString;
    }
    window.open(url, "_blank");
  }
}
