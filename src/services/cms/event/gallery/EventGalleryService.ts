import ApiService from "@/core/services/ApiService";

const apiService = ApiService;

export default class EventGalleryService {
  #api = null;
  constructor() {
    // @ts-ignore
    this.#api = "admin/event";
  }

  paginate(eventId, data = {}, index = null) {
    let url = `${this.#api}/${eventId}/gallery`;
    if (index != null) url = `${url}?page=${index}`;
    const param = {
      params: data,
    };
    return apiService.query(url, param);
  }

  show(eventId, id) {
    const url = `${this.#api}/${eventId}/gallery/${id}`;
    return apiService.get(url);
  }
  sort(data = []) {
    const url = `${this.#api}/sort`;
    return apiService.post(url, data);
  }

  store(eventId, data) {
    const url = `${this.#api}/${eventId}/gallery`;
    return apiService.post(url, data);
  }

  update(eventId, id, data) {
    const url = `${this.#api}/${eventId}/gallery/${id}`;
    return apiService.post(url, data);
  }

  delete(eventId, id) {
    const url = `${this.#api}/${eventId}/gallery/${id}`;
    return apiService.delete(url);
  }
}
