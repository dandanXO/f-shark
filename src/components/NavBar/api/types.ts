export enum GetNavBarAPI {
  GetResetPassword = '/user/reset/password',
  GetFeeInfo = '/agent/info/trialFeeInfo',
}

export interface IGetResetPasswordRequest {
  /**
   * 新密码
   */
  newPwd: string
  /**
   * 就密码
   */
  oldPwd: string
}

export interface IGetResetPasswordResponse {
  code: number
  data: boolean
  message: string
}
export interface IGetFeeInfoRequest {
  [key: string]: any
}
export interface IGetFeeInfoResponse {
  code: number
  data: Data
  message: string
  [property: string]: any
}
export interface Data {
  /**
   * 体验金金额
   */
  balance: number
  coin: string
  /**
   * 体验金过期时间
   */
  expirationTime: number
  userId: number
  [property: string]: any
}
