// api
export enum MemberManagementAPI {
  MemberManagement = '/agent/statistic/frontPage',
  changeMemberManagementStatus = '/external/agent/promoteLink/changeStatus',
}

export interface DashboardData {
  commissionOverviewThisMonth: CommissionOverview
  commissionOverviewLastMonth: CommissionOverview
  todayMemberProfile: MemberProfile
  dataOverviewToday: DataOverview
  dataOverviewYesterday: DataOverview
  dataOverviewThisMonday: DataOverview
  dataOverviewLastMonday: DataOverview
  gameDatasToday: GameData[]
  gameDatasYesterday: GameData[]
  gameDatasThisMonth: GameData[]
}

export interface CommissionOverview {
  /**
   * 上级代理佣金
   */
  agentCommission: number
  /**
   * 佣金
   */
  commission: number
  /**
   * 佣金比例
   */
  commissionRate: number
  /**
   * 上月抵扣
   */
  deductLastMonth: number
  /**
   * 本月剩余抵扣
   */
  deductRemainThisMonth: number
  /**
   * 红利
   */
  dividend: number
  /**
   * 净盈利，总盈利-成本(红利+平台费+充提手续费+上月抵扣)
   */
  netProfit: number
  /**
   * 平台费
   */
  platformFee: number
  /**
   * 返水
   */
  rebate: number
  /**
   * 充提总手续费
   */
  rechargeWithdrawFee: number
  /**
   * 总盈利
   */
  totalProfit: number
  /**
   * 有效会员
   */
  validMemberCount: number
}

export interface MemberProfile {
  newMembers: number
  activeMembers: number
}

export interface DataOverview {
  /**
   * 投注金额
   */
  betAmount: number
  /**
   * 投注人数
   */
  betMemberCount: string
  /**
   * 公司总盈利
   */
  companyProfit: number
  /**
   * 首充金额
   */
  firstRechargeMemberAmount: number
  /**
   * 首充人数
   */
  firstRechargeMemberCount: number
  /**
   * 代充金额
   */
  insteadRecharge: number
  /**
   * 代充人数
   */
  insteadRechargeCount: string
  /**
   * 新注册用户
   */
  newMembers: string
  /**
   * 充值金额
   */
  rechargeAmount: number
  /**
   * 充值人数
   */
  rechargeCount: string
  /**
   * 数据更新时间
   */
  updateTime: number
  /**
   * 有效投注金额
   */
  validBetAmount: number
  /**
   * 提现金额
   */
  withdrawAmount: number
}

export interface GameData {
  name: string
  validBetAmount: number
  profit: number
}

// api
export enum AgentChangeRecordAPI {
  AgentChangeRecord = '/agent/user/accountChangeList',
}

export interface IAgentChangeRecordStatusRequest {
  ids: number[]
  enable: 0 | 1
}

export type IUpdataAgentChangeRecordStatusResponse = boolean

export interface IBalanceTypeRequest {
  userId: number
}

export interface IAgentChangeRecordRequest {
  startTime: number
  endTime: number
  includeAgentRechargeMember: boolean
  types?: number[]
  status?: number
  current: number
  size: number
}

export interface AccountChange {
  createTime: number
  updateTime: number
  orderId: string
  userId: number
  amount: number
  coin: string
  status: 0 | 1 | 2 // 只允许 0、1、2 三个值
  amountBefore: number
  amountAfter: number
  type: number
  changeType: number
  remark: string
}

export interface IBalanceTypeResponse {
  code: number
  name: string
}

// api
export enum SponsoredLinksAPI {
  AddSponsoredLinks = '/agent/promoteLink/addPromoteLink',
  SponsoredLinksList = '/agent/promoteLink/pageInfo',
  EditSponsoredLinks = '/agent/promoteLink/editPromoteLink',
  CheckSponsoredLinksUseStatus = '/external/agent/SponsoredLinks/checkPlanInUsing',
  CheckSponsoredLinks = '/agent/promoteLink/checkAddPromoteLink',
  ExportMemberInfo = '/agent/promoteLink/exportMemberInfo',
}

export interface ISponsoredLinksListRequest {
  /**
   * 页码
   */
  current: number
  /**
   * 一页数量
   */
  size: number
  /**
   * 货币
   */
}
export type IEditSponsoredLinksResponse = boolean
export type IAddSponsoredLinksResponse = boolean
export interface IEditSponsoredLinksRequest {
  id?: number
  name?: string
  coin?: string
  rebateConfigInfos?: Array<{
    validMember: number

    companyProfit: number

    rebateRatio: number
    // 这里添加返佣规则对象的具体属性
  }>
  remark?: string
  officialDefault?: 0 | 1 // 1: 是, 0: 不是
}

export interface IAddSponsoredLinksRequest {
  remark: string
}

export interface IPlatformFeeDetailRequest {
  /**
   * 用户ID
   */
  agentUserId: number
  month?: number
}

export type ISponsoredLinksIfUseResponse = boolean
export type IcheckSponsoredLinksResponse = boolean

export interface ISponsoredLinksIfUseRequest {
  /**
   * 用户ID
   */
  id: number
}

export interface IcheckSponsoredLinksRequest {
  /**
   * 用户ID
   */
  id: number
}

export interface IPlatformFeeDetailItem {
  gameId: number // 游戏ID，可选
  gameName: string // 游戏名称，可选
  validBetAmount: number // 有效下注金额，可选
  companyProfit: number // 公司盈利，可选
  platformFee: number // 平台费，可选
  rate: number // 利率或其他数值，具体根据实际情况定义，可选
}

export enum ExclusiveStatus {
  NoLinkStatus = 0, // 无链接
  NormalLink = 1, // 普通链接
  ExclusiveLink = 2, // 专属链接
}

export interface ISponsoredLinksListResponse {
  id?: number
  promoteLink?: string
  userName?: string
  operatorId?: number
  operatorName?: string
  updateTime?: number
  createTime?: number
  promoteLinkEnable?: number
  domainEnable?: number
  remark?: string
  registerCount?: number
  rechargeCount?: number
  linkCode: string
  exclusiveStatus?: ExclusiveStatus
}

export interface IGetExportMemberInfoRequest {
  /**
   * 推广链接code
   */
  linkCode: string
}
