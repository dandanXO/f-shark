// import { service } from '@/service'
import http from '@/service'
import {
  AgentChangeRecordAPI,
  IAgentChangeRecordRequest,
  AccountChange,
  IBalanceTypeRequest,
  IBalanceTypeResponse,
  MemberManagementAPI,
  DashboardData,
  SponsoredLinksAPI,
  IAddSponsoredLinksRequest,
  ISponsoredLinksIfUseRequest,
  ISponsoredLinksIfUseResponse,
  ISponsoredLinksListRequest,
  ISponsoredLinksListResponse,
  IcheckSponsoredLinksResponse,
  IEditSponsoredLinksRequest,
  IEditSponsoredLinksResponse,
  IGetExportMemberInfoRequest,
  RealtimeNewMemberRequest,
  RealtimeNewMemberResponse,
  RealtimeRechargeRequest,
} from './types'
import { Result, Records } from '@/service/types'

/**
 * 推广链接接口
 * @param data
 * @returns
 */
export function getMemberManagement() {
  return http.get<Result<DashboardData>>(
    MemberManagementAPI.MemberManagement,
    {}
  )
}

export function getAgentChangeRecord(request: IAgentChangeRecordRequest) {
  return http.post<Result<Records<AccountChange>>>(
    AgentChangeRecordAPI.AgentChangeRecord,
    request
  )
}

export async function getbalanceType(request: IBalanceTypeRequest) {
  const { data } = await http.post<Result<IBalanceTypeResponse>>(
    '/fund/userAccount/balanceTypes',
    request,
    { params: { userId: request.userId } }
  )
  return data
}

export async function getProxySubType() {
  const { data } = await http.post<Result<IBalanceTypeResponse>>(
    '/fund/userAccount/proxySubTypes'
  )
  return data
}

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
 * 检查佣金方案是否使用
 * @param data
 * @returns
 */
export function checkSponsoredLinksIfUse(data: ISponsoredLinksIfUseRequest) {
  return http.get<ISponsoredLinksIfUseResponse>(
    SponsoredLinksAPI.CheckSponsoredLinksUseStatus,
    {
      params: { id: data.id },
    }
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
  data: IGetExportMemberInfoRequest & { file: true }
) {
  return http.post<Result>(
    SponsoredLinksAPI.ExportMemberInfo,
    {
      linkCode: data,
    },
    { responseType: 'blob', file: true }
  )
}

/**
 * 实时新增会员
 */
export function getRealtimeNewMember(data: RealtimeNewMemberRequest) {
  return http.post<Result<Records<RealtimeNewMemberResponse>>>(
    MemberManagementAPI.RealtimeNewMember,
    data
  )
}

/**
 * 实时播报会员充值
 * @param data
 * @returns
 */
export function getRealtimeRecharge(data: RealtimeRechargeRequest) {
  return http.post<Result<Records<RealtimeNewMemberResponse>>>(
    MemberManagementAPI.RealtimeRecharge,
    data
  )
}

/**
 * 实时播报首充会员
 * @param data
 * @returns
 */
export function getRealtimeFirstRecharge(data: RealtimeRechargeRequest) {
  return http.post<Result<Records<RealtimeNewMemberResponse>>>(
    MemberManagementAPI.RealtimeFirstRecharge,
    data
  )
}
