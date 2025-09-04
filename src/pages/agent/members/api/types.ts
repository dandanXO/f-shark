// api
export enum MemberListAPI {
  AddRecharged = '/agent/user/rechangeTo',
  Smscode = '/user/send/smsCode',
  MemberListList = '/agent/user/agentMemberList',
  GetmemberDetail = '/agent/user/memberDetail',
  CheckMemberListUseStatus = '/external/agent/MemberList/checkPlanInUsing',
  CheckMemberList = '/agent/promoteLink/checkAddPromoteLink',
  VipLevelList = '/user/vipList',
  ExportMemberList = '/agent/user/exportMemberListV2',
  ProxyBalance = '/fund/userAccount/proxyBalance',
}

export interface IMemberListListRequest {
  registerBeginTime?: number // 注册时间开始
  registerEndTime?: number // 注册时间结束
  validMember?: boolean // 有效会员
  memberUserName?: string // 会员账号
  statisticBeginDate: number // 统计开始时间 (格式: yyyyMMdd)
  statisticEndDate: number // 统计结束时间 (格式: yyyyMMdd)
  vipLevels?: number[]
  beginTime: number
  endTime: number
  timeType: number
  rechargeAmountBegin?: number
  rechargeAmountEnd?: number
  /**
   * 页码
   */
  current?: number
  /**
   * 一页数量
   */
  size?: number
  /**
   * 货币
   */
}

export interface IGetMemberDetailResponse {
  /**
   * 余额
   */
  balance: string
  /**
   * 投注金额
   */
  betAmount: number
  /**
   * 投注单数
   */
  betCount: number
  /**
   * 公司盈利
   */
  companyProfitAmount: number
  /**
   * 注册时间
   */
  createTime: number
  /**
   * 设备
   */
  device: string
  /**
   * 设备id
   */
  deviceId: string
  /**
   * 红利
   */
  dividend: number
  /**
   * 首充金额
   */
  firstRechargeAmount: number
  /**
   * 首充时间
   */
  firstRechargeTime: number
  /**
   * 注册链接
   */
  fromLink: string
  /**
   * 代充
   */
  insteadRechargeAmount: number
  /**
   * 最后登录时间
   */
  loginTime: number
  /**
   * 盈利
   */
  profitAmount: number
  /**
   * 返水
   */
  rebate: number
  /**
   * 充值
   */
  rechargeAmount: number
  telArea: string
  telephone: string
  userName: string
  /**
   * 有效投注金额
   */
  validBetAmount: number
  vipLevel: number
  /**
   * 提现
   */
  withdrawAmount: number

  // 体验金
  trailFee: number
}
export type IAddMemberListResponse = boolean
export interface IGetmemberDetailRequest {
  memberUserId: number
  statisticBegin: number
  statisticEnd: number
}

export interface IGetSmsCodeRequest {
  validateType: string
  lotNumber: string
  captchaOutput: string
  passToken: string
  genTime: string
}

export interface IAddRechargedRequest {
  remark: string
  amount: number
  turnoverMultiple: number
  userNames: string[]
  code?: string
  rechargeType: number
}

export interface IPlatformFeeDetailRequest {
  /**
   * 用户ID
   */
  agentUserId: number
  month?: number
}

export type IAddRechargedResponse = boolean
export type ICheckMemberListResponse = boolean

export interface IMemberListIfUseRequest {
  /**
   * 用户ID
   */
  id: number
}

export interface IcheckMemberListRequest {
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

export interface IMemberListResponse {
  userId?: number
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
  firstRechargeAmount?: number
  firstRechargeTime?: number
  status?: number
}

export interface IVipLevelList {
  level?: number
  levelName?: string
}

export interface IExportMemberListRequest {
  userId?: number
  [property: string]: any
}
