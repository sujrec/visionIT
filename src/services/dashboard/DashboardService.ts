import BaseAPIService from "@/@core/BaseAPIService";
import { APIResponse } from "@/types/APIResponse";
import { Dashboard } from "@/types/dashboard/Dashbord";

export default class DashboardService extends BaseAPIService {

  constructor() {
    super('admin')
  }

   async getStats() {
      return this.get<APIResponse<Dashboard[]>>('get/stats')
    } 
}
