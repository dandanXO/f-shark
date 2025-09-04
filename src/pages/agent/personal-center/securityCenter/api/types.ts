export enum GetAPI {
  GetResetPassword = '/user/reset/password',
  GetBindPhone = '/user/binding/telephone',
  GetIsBindPhone = '/user/binding/checkTelephone',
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
  data: boolean
  message: string
  [property: string]: any
}
