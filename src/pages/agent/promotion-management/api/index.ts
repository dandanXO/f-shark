// import { service } from '@/service'
import http from '@/service'
import {
  SponsoredLinksAPI,
  IAddSponsoredLinksRequest,
  ISponsoredLinksListRequest,
  ISponsoredLinksListResponse,
  IcheckSponsoredLinksResponse,
  IEditSponsoredLinksRequest,
  IEditSponsoredLinksResponse,
  IGetExportMemberInfoRequest,
} from './types'
import { Result, Records } from '@/service/types'

/**
 * 佣金方案列表接口
 * @param data
 * @returns
 */
export function getSponsoredLinksList(data: ISponsoredLinksListRequest) {
  return http.post<Result<Records<ISponsoredLinksListResponse>>>(
    SponsoredLinksAPI.SponsoredLinksList,
    data
  )
}

/**
 * 编辑佣金方案
 * @param data
 * @returns
 */
export function editSponsoredLinks(data: IEditSponsoredLinksRequest) {
  return http.post<Records<IEditSponsoredLinksResponse>>(
    SponsoredLinksAPI.EditSponsoredLinks,
    data
  )
}

/**
 * 增加佣金方案
 * @param data
 * @returns
 */
export function addSponsoredLinks(data: IAddSponsoredLinksRequest) {
  return http.post<Result<Records<IEditSponsoredLinksResponse>>>(
    SponsoredLinksAPI.AddSponsoredLinks,

    data
  )
}

/**
 * 删除佣金方案
 * @param data
 * @returns
 */
export function checkSponsoredLinks() {
  return http.get<IcheckSponsoredLinksResponse>(
    SponsoredLinksAPI.CheckSponsoredLinks
  )
}

/**
 * 导出会员信息接口
 * @param data
 * @returns
 */
export function getExportMemberList(
  data: IGetExportMemberInfoRequest & { file?: true }
) {
  return http.post<Result>(
    SponsoredLinksAPI.ExportMemberInfo,
    {
      linkCode: data,
    },
    { responseType: 'blob', file: true }
  )
}
