import http from '@/service'
import {
  CommonApi,
  ICommonApiRequest,
  ICommonApiResponse,
  IPlatformBalance,
  IGetExportExcelListRequest,
  IGetExportExcelListResponse,
  IGetPaymentListRequest,
  IGetPaymentListResponse,
  IGetDomainsDomainResponse,
  IReportDomainRequest,
  IReportDomainResponse,
  IGetUserInfoResponse,
} from './types'
import { Result } from '@/service/types'

export function getDeviceId(data: ICommonApiRequest) {
  return http.post<Result<ICommonApiResponse>>(CommonApi.GetDeviceId, data)
}

export function getBalance() {
  return http.post<Result<IPlatformBalance>>(CommonApi.GetBalance)
}

/**
 * 导出excel列表
 * @param data
 * @returns
 */
export function getExportExcelList(data: IGetExportExcelListRequest) {
  return http.get<IGetExportExcelListResponse>(CommonApi.GetExportExcelList, {
    params: data,
  })
}

/**
 *  支付类型列表
 * @param data
 * @returns
 */
export function getPaymentList(data: IGetPaymentListRequest) {
  return http.post<Result<IGetPaymentListResponse>>(CommonApi.GetPaymentList, {
    data,
  })
}

// 上报异常域名
export function reportDomain(data: IReportDomainRequest) {
  return http.post<IReportDomainResponse>(CommonApi.reportDomain, data)
}

// 获取域名列表
export function getDomains() {
  return http.get<Result<IGetDomainsDomainResponse>>(CommonApi.getDomains)
}

// 获取用户信息
export function fetchUserInfo() {
  return http.get<Result<IGetUserInfoResponse>>(CommonApi.FetchUserInfo)
}

// 获取USDT地址协议
export function getAddressProtocol(address: string) {
  return http.get<Result<string>>(CommonApi.getAddressProtocol, {
    params: { address },
  })
}
