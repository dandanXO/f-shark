import http from '@/service'
import {
  MemberListAPI,
  IGetSmsCodeRequest,
  IGetBalanceRequest,
  IGetBalanceReponse,
  IAddRechargedRequest,
  IGetFeeInfoReponse,
  IGetFeeInfoRequest,
} from './types'
import { Result } from '@/service/types'

/**
 * 验证码
 * @param request
 * @returns
 */
export function getSmsCode(request: IGetSmsCodeRequest) {
  return http.post<Result<string>>(MemberListAPI.Smscode, request)
}

/**
 * 验证码
 * @param request
 * @returns
 */
export function getSmsCodeByTelephone(request: IGetSmsCodeRequest) {
  return http.post<Result<string>>(MemberListAPI.smsCodeByTelephone, request)
}

export async function addRecharged(request: IAddRechargedRequest) {
  const { code, data, message } = await http.post<Result<boolean>>(
    MemberListAPI.AddRecharged,
    request
  )
  return { code, data }
}

export function getBalance(request?: IGetBalanceRequest) {
  return http.post<Result<IGetBalanceReponse>>(MemberListAPI.balance)
}

export async function checkDirectSubs(request: any) {
  const { code, data, message } = await http.post<Result<string[]>>(
    MemberListAPI.checkDirectSubs,
    request
  )
  return { code, data }
}
// 获取体验金信息
export function getFeeInfo(request?: IGetFeeInfoRequest) {
  return http.get<Result<IGetFeeInfoReponse>>(MemberListAPI.GetFeeInfo)
}
