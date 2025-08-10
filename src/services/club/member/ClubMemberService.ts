import BaseAPIService from "@/@core/BaseAPIService";
import { APIPaginateResponse, APIResponse, APIResponseWithMessage } from "@/types/APIResponse";
import { ClubMemberView } from "@/types/club/member/ClubMember";

export default class ClubMemberService extends BaseAPIService {
  private apiURL = "admin/club";

  constructor() {
    super('admin');
  }

  async paginate(clubId: string, index: number, data: any) {
    return this.query<APIPaginateResponse<ClubMemberView[]>>(`club/${clubId}/member?page=${index}`, { params: data });
  }

  async getAllMembers(index: number, data: any) {
    return this.query<APIPaginateResponse<ClubMemberView[]>>(`club-member?page=${index}`, { params: data });
  }

  async show(clubId: string, id: number) {
    return this.get<APIResponse<ClubMemberView>>(`club/${clubId}/member/${id}`);
  }

  async store(clubId: string, data: any) {
    return this.post<APIResponseWithMessage>(`club/${clubId}/member`, data);
  }

  async update(clubId: string, id: number, data: any) {
    const url = `club/${clubId}/member/${id}`;
    return this.post<APIResponseWithMessage>(`club/${clubId}/member/${id}`, data);
  }

  async destroy(clubId: string, id: number) {
    return this.delete<APIResponseWithMessage>(`club/${clubId}/member/${id}`);
  }

  exportExcelFile(data: any = {}) {
    let url = import.meta.env.VITE_API_URL + `admin/club/member/export-excel`;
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
