// 充值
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
export enum WithdrawalHistoryAPI {
  WithdrawalHistory = '/agent/user/withdrawList',
  changeWithdrawalHistoryStatus = '/external/agent/promoteLink/changeStatus',
  GetWithdrawInfo = '/fund/withdraw/info',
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

export interface IWithdrawInfoRequest {
  /**
   * 是否代理后台提交，true:代理后台提交，其它地方不用传
   */
  agentWallet?: boolean
}

export interface IWithdrawInfo {
  /**
   * 余额
   */
  balance: number
  /**
   * 银行卡提现是否开启
   */
  bankWithdrawOpen: boolean
  /**
   * 玩家已绑定的银行卡
   */
  cardList: Card[]
  /**
   * 币种
   */
  coin: string
  /**
   * 提现配置
   */
  config?: WithdrawIConfig
  /**
   * 剩余流水
   */
  leftAmount?: number
  /**
   * 手机号
   */
  mobile: string
  /**
   * 真实姓名
   */
  name: string
  /**
   * 是否需要短信验证，这版本没有
   */
  needSms: boolean
  /**
   * 支持数字货币协议
   */
  protocols: string[]
  /**
   * 推荐金额
   */
  recommendAmount: number[]
  usdtRecommendAmount: number[]
  /**
   * 所需流水
   */
  requireAmount: number
  /**
   * 已绑定USDT地址
   */
  usdtList: Usdt[]
  /**
   * 玩家今日提现额度
   */
  withdrawSumAmount?: number
  /**
   * 玩家今日提现次数
   */
  withdrawTimes?: number
  /**
   * 提现限额最小值
   */
  minAmount: number
  /**
   * 提现限额最大值
   */
  maxAmount: number
}

//會員詳情
export enum MemberInfoAPI {
  PaymentInfo = '/fund/withdraw/bank/userList',
}

export interface IPaymentInfoRequest {
  /**
   * 银行ID
   */
  bankId?: number
  /**
   * 卡号
   */
  cardNo?: string
  /**
   * 姓名, 银行卡对应真实姓名
   */
  name?: string
  userId?: number
  [property: string]: any
}

export interface IPaymentInfoResponse {
  /**
   * 地址
   */
  address: string
  bankId: number
  bankName: string
  cardId: number
  /**
   * 卡事情
   */
  cardNo: string
  createTime: number
  /**
   * 真实姓名
   */
  name: string
  /**
   * 选中状态, 0：未选择， 1：已选中
   */
  selected: number
  /**
   * 状态, 0：正常 1：已删除
   */
  status: number
  updateTime: number
  userId: number
  [property: string]: any
}
