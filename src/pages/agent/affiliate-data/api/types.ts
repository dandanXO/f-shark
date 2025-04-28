export enum AffiliateDataAPI {
  AffiliateStatisticList = '/agent/statistic/getUnderlingAgentStatisticPage',
  CreatAgent = '/agent/user/createAgent',
}

export interface IAffiliateStatisticListRequest {
  current: number
  size: number
  /**
   * 代理级别，1:一级 2:二级 3:三级
   */
  agentLevel?: number
  /**
   * 代理账号
   */
  agentUserName?: string
  /**
   * 开始时间，和管理后台报表保持一致
   */
  beginDate: number
  /**
   * 结束时间
   */
  endDate: number
  /**
   * 搜索类型，1:代理 2:上级代理
   */
  searchType?: number
  /**
   * 时间类型，1:天 2:周 3:月
   */
  type: number
}

export interface IAffiliateStatisticListResponse {
  activeMembers: number
  /**
   * 代理层级
   */
  agentLevel: number
  agentUserId: number
  /**
   * 代理账号
   */
  agentUserName: string
  betAmount: number
  betCount: number
  /**
   * 下注会员数
   */
  betMemberCount: number
  /**
   * 输赢金额
   */
  companyProfit: number
  /**
   * 红利
   */
  dividend: number
  /**
   * 首存金额
   */
  firstRechargeMemberAmount: number
  /**
   * 首存会员数
   */
  firstRechargeMemberCount: number
  insteadRechargeAmount: number
  /**
   * 注册会员数
   */
  newMembers: number
  /**
   * 上级代理
   */
  parentAgentName: string
  platformFee: number
  rebate: number
  /**
   * 充值金额
   */
  rechargeAmount: number
  /**
   * 充值会员数
   */
  rechargeMemberCount: number
  settlementAmount: number
  thirdRedAmount: number
  thirdRewardAmount: number
  /**
   * 有效投注额
   */
  validBetAmount: number
  /**
   * 有效会员数
   */
  validMemberCount?: number
  withdrawAmount: number
  /**
   * 提现会员数
   */
  withdrawMemberCount: number
}
export interface ICreatAgentRequest {
  /**
   * 所属国家
   */
  countryId: string
  /**
   * 下级代理密码
   */
  password: string
  /**
   * 区号
   */
  telArea: string
  /**
   * 手机号
   */
  telephone: string
  /**
   * 下级代理用户名
   */
  userName: string
}

export type ICreatAgentResponse = boolean
