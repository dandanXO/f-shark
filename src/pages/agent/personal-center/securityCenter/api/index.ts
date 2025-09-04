import http from '@/service'

import {
  GetAPI,
  IGetResetPasswordRequest,
  IGetResetPasswordResponse,
  IGetFeeInfoRequest,
  IGetFeeInfoResponse,
} from './types'
import { Records, Result } from '@/service/types'

/**
 * 重置密码
 * @param data
 * @returns
 */
export function getResetPassword(data: IGetResetPasswordRequest) {
  return http.post<Result<Records<IGetResetPasswordResponse>>>(
    GetAPI.GetResetPassword,
    data
  )
}

/**
 * 绑定手机号
 * @param data
 * @returns
 */
export function getBindPhone(params?: IGetFeeInfoRequest) {
  return http.post<Result<IGetFeeInfoResponse>>(GetAPI.GetBindPhone, params)
}

/**
 * 绑定手机号
 * @param data
 * @returns
 */
export function getIsBindPhone() {
  return http.post<Result<boolean>>(GetAPI.GetIsBindPhone)
}
