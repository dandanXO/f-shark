// api
export enum RechargHistoryAPI {
  RechargHistory = '/agent/user/rechargeList',
  changeRechargHistoryStatus = '/external/agent/promoteLink/changeStatus',
}

export interface IRechargHistoryStatusRequest {
  ids: number[]
  enable: 0 | 1
}

export type IUpdataRechargHistoryStatusResponse = boolean

export interface IRechargHistoryRequest {
  /**
   * 页码
   */
  current: number
  /**
   * 订单号
   */
  memberUserId: number
  /**
   * 商户id
   */
  merchantId?: string

  /**
   * 一页数量
   */
  size: number

  /**
   * 开始时间
   */
  statisticBegin: number
  /**
   * 结束时间，Long类型，时间戳
   */
  statisticEnd: number
}

export interface IRechargHistoryResponse {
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
