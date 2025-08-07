import BaseAPIService from '@core/BaseAPIService'

import type { AdminUserView } from '@/types/admin-user/AdminUser'
import type { APIResponse, APIResponseWithMessage } from '@/types/APIResponse'
import type { UserCredentials, UserVerificationCredentials } from '@/types/auth/UserCredentials'

export default class AdminUserLoginService extends BaseAPIService {
  constructor() {
    super('admin')
  }

  async checkVerificationEnabled(data: UserCredentials) {
    return this.post<APIResponse<AdminUserView>>('check/verification-enabled', data)
  }

  async checkLoginUser(data: UserCredentials) {
    return this.post<APIResponse<AdminUserView>>('login', data)
  }

  async doVerify() {
    return this.get<APIResponse<AdminUserView>>('do-verify')
  }

  async logout(data: any) {
    return this.post<APIResponseWithMessage>('logout', data)
  }

  async verifyMfaVerificationCode(data: UserVerificationCredentials) {
    return this.post<APIResponseWithMessage>('verify/mfa-verification-code', data)
  }

  async verifyEmailVerificationCode(data: UserVerificationCredentials) {
    return this.post<APIResponseWithMessage>('verify/email-verification-code', data)
  }

  async requestEmailVerificationCode(data: any) {
    return this.post<APIResponseWithMessage>('request/verification-code', data)
  }
}
