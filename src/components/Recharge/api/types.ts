// api
export enum MemberListAPI {
  Smscode = '/user/send/smsCode',
  smsCodeByTelephone = '/user/send/smsCodeByTelephone',
  balance = '/fund/userAccount/proxyBalance',
  AddRecharged = '/agent/user/rechangeTo',
  checkDirectSubs = '/agent/user/checkDirectSubs',
  GetFeeInfo = '/agent/info/trialFeeInfo',
}
export interface IGetSmsCodeRequest {
  validateType: string
  lotNumber: string
  captchaOutput: string
  passToken: string
  genTime: string
}

export interface IGetBalanceRequest {
  [k: string]: any
}

export interface IGetBalanceReponse {
  // 余额
  balance: number
  // 币种
  coin: string
  userId: number
  centerBalance: number
}

export interface IAddRechargedRequest {
  remark: string
  amount: number
  turnoverMultiple: number
  userNames: string[]
  rechargeType: number
}
export interface IGetFeeInfoReponse {
  code: number
  data: Data
  message: string
  [property: string]: any
}

export interface FeeInfoData {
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
