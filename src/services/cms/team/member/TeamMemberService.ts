import ApiService from "@/core/services/ApiService";

const apiService = ApiService;

export default class TeamMemberService {
  #api = null;
  constructor() {
    // @ts-ignore
    this.#api = "admin/team";
  }

  paginate(teamId, data = {}, index = null) {
    let url = `${this.#api}/${teamId}/member`;
    if (index != null) url = `${url}?page=${index}`;
    const param = {
      params: data,
    };
    return apiService.query(url, param);
  }

  show(teamId, id) {
    const url = `${this.#api}/${teamId}/member/${id}`;
    return apiService.get(url);
  }

  sort(teamId, data) {
    const url = `${this.#api}/${teamId}/member/get/sort`;
    return apiService.post(url, data);
  }

  store(teamId, data) {
    const url = `${this.#api}/${teamId}/member`;
    return apiService.post(url, data);
  }

  update(teamId, id, data) {
    const url = `${this.#api}/${teamId}/member/${id}`;
    return apiService.post(url, data);
  }

  delete(teamId, id) {
    const url = `${this.#api}/${teamId}/member/${id}`;
    return apiService.delete(url);
  }
}
