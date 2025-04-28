// api
export enum BetHistoryAPI {
  BetHistory = '/agent/user/gameBetSumList',
  changeBetHistoryStatus = '/external/agent/promoteLink/changeStatus',
  betSingleList = '/agent/user/gameBetSingleList',
}

export interface IBetHistoryStatusRequest {
  ids: number[]
  enable: 0 | 1
}

export type IUpdataBetHistoryStatusResponse = boolean

export interface IBetHistoryRequest {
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

export interface IBetHistoryResponse {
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

export interface IBetSingleListRequest {
  current: number
  /**
   * 游戏id
   */
  gameId: number
  /**
   * 会员用户id
   */
  memberUserId: number
  size: number
  /**
   * 统计开始时间
   */
  statisticBegin: number
  /**
   * 统计结束时间
   */
  statisticEnd: number
}

export interface IBetSingleListResponse {
  /**
   * 投注金额
   */
  betAmount: number
  /**
   * 投注内容
   */
  betContent: string
  /**
   * 游戏类型
   */
  gameType: number
  /**
   * 派彩金额
   */
  settleAmount: number
  /**
   * 盈利
   */
  settlementProfit: number
  /**
   * 投注单号
   */
  transactionId: string
  /**
   * 下注时间
   */
  transactionTime: number
}
