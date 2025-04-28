// import { service } from '@/service'
import http from '@/service'

import {
  SponsoredLinksAPI,
  ISponsoredLinksRequest,
  ISponsoredLinksResponse,
  IUpdataSponsoredLinksStatusResponse,
  ISponsoredLinksStatusRequest,
  IGetExportMemberInfoRequest,
} from './types'
import { Result, Records } from '@/service/types'

/**
 * 推广链接接口
 * @param data
 * @returns
 */
export async function getSponsoredLinks(request: ISponsoredLinksRequest) {
  const { data, message, code }: Result<Records<ISponsoredLinksResponse>> =
    await http.post<Result<Records<ISponsoredLinksResponse>>>(
      SponsoredLinksAPI.SponsoredLinks,
      request
    )
  const { total, records } = data
  return { list: records, total }
}

/**
 * 推广链接接口
 * @param data
 * @returns
 */
export function changeSponsoredLinksStatus(data: ISponsoredLinksStatusRequest) {
  return http.post<IUpdataSponsoredLinksStatusResponse>(
    SponsoredLinksAPI.changeSponsoredLinksStatus,
    {
      params: data,
    }
  )
}

/**
 * 导出会员信息接口
 * @param data
 * @returns
 */
export function getExportMemberList(
  data: IGetExportMemberInfoRequest & { file: true }
) {
  return http.post<Result>(
    SponsoredLinksAPI.exportMemberInfo,
    {
      linkCode: data,
    },
    { responseType: 'blob', file: true }
  )
}
