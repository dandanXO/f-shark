// 充值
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

// 代充
export enum AgentRechargHistoryAPI {
  AgentRechargHistory = '/agent/user/agentRechargeList',
  changeAgentRechargHistoryStatus = '/external/agent/promoteLink/changeStatus',
}

export interface IAgentRechargHistoryStatusRequest {
  ids: number[]
  enable: 0 | 1
}

export type IUpdataAgentRechargHistoryStatusResponse = boolean

export interface IAgentRechargHistoryRequest {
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

export interface IAgentRechargHistoryResponse {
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

//提現
// api
export enum WithdrawalHistoryAPI {
  WithdrawalHistory = '/agent/user/withdrawList',
  changeWithdrawalHistoryStatus = '/external/agent/promoteLink/changeStatus',
}

export interface IWithdrawalHistoryStatusRequest {
  ids: number[]
  enable: 0 | 1
}

export type IUpdataWithdrawalHistoryStatusResponse = boolean

export interface IWithdrawalHistoryRequest {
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

export interface IWithdrawalHistoryResponse {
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

// 投注詳情
// api
export enum BetHistoryAPI {
  BetHistory = '/agent/user/gameBetSumList',
  changeBetHistoryStatus = '/external/agent/promoteLink/changeStatus',
  betSingleList = '/agent/user/gameBetSingleList',
  betOrder = '/agent/order/searchOrders',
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

export interface IBetOrderRequest {
  /**
   * 当前页
   */
  current?: number
  endTime?: number
  /**
   * 游戏id
   */
  gameId?: number
  /**
   * 单号
   */
  orderId?: string
  /**
   * 1:订单id  2:三方订单id
   */
  searchOrderType?: number
  /**
   * 1:下单时间  2:结算时间
   */
  searchTimeType: number
  /**
   * 每页条数
   */
  size?: number
  /**
   * 区间
   */
  startTime: number
  /**
   * 注单状态 0未结算 1取消 2已结算
   */
  ticketStatus?: number
  [property: string]: any
}
