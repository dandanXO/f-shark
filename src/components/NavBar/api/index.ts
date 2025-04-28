import http from '@/service'

import {
  GetNavBarAPI,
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
    GetNavBarAPI.GetResetPassword,
    data
  )
}

/**
 * 获取体验金
 * @param data
 * @returns
 */
export function getFeeInfo(params?: IGetFeeInfoRequest) {
  return http.get<Result<IGetFeeInfoResponse>>(GetNavBarAPI.GetFeeInfo)
}
