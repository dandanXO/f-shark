// api
export enum SponsoredLinksAPI {
  SponsoredLinks = '/agent/statistic/promoteLinkSumPage',
  changeSponsoredLinksStatus = '/external/agent/promoteLink/changeStatus',
  exportMemberInfo = '/agent/promoteLink/exportMemberInfo',
}

export interface IGetExportMemberInfoRequest {
  /**
   * 推广链接code
   */
  linkCode: string
}

export interface ISponsoredLinksStatusRequest {
  ids: number[]
  enable: 0 | 1
}

export type IUpdataSponsoredLinksStatusResponse = boolean

export interface ISponsoredLinksRequest {
  statisticBegin: number | string
  statisticEnd: number | string
  domainList?: number[]
  current?: number
  pageSize?: number
  enable?: boolean | number
}

export interface ISponsoredLinksResponse {
  length: number
  createTime: number
  updateTime: number
  orderId: string
  userId: number
  userType: number
  username: string
  coin: string
  amount: number
  bankId: number
  bankName: string
  name: string
  cardNo: string
  riskType: string
  withdrawType: number
  status: number
  riskApprover: string
  riskApvRemark: string
  approver: string
  approveRemark: string
  merchant: string
  merchantCode: string
  userLevel: string
  aisleType: number
  seperateCreator: string
  seperateDate: number
  seperateReason: string
}
