export enum AffiliateDataDetailAPI {
  AffiliateDataDetailList = '/agent/user/agentMemberList',
}

export interface IAffiliateDataDetailListRequest {
  current: number
  size: number
  /**
   * 开始时间戳，跟timeType关联
   */
  beginTime?: number
  /**
   * 结束时间戳，跟timeType关联
   */
  endTime?: number
  /**
   * 会员账号
   */
  memberUserName?: string
  /**
   * 注册时间开始，时间戳,到毫秒
   */
  registerBeginTime?: number
  /**
   * 注册时间结束，时间戳,到毫秒
   */
  registerEndTime?: number
  /**
   * 统计开始时间，格式:yyyyMMdd
   */
  statisticBeginDate?: number
  /**
   * 统计结束时间，格式:yyyyMMdd
   */
  statisticEndDate?: number
  /**
   * 下级代理id
   */
  subAgentUserId?: number
  /**
   * 时间查询类型，1:注册 2:首充 3:充值
   */
  timeType?: number
  /**
   * 有效会员，true:是有效会员
   */
  validMember?: boolean
}

export interface IAffiliateDataDetailListResponse {
  /**
   * 注册时间
   */
  createTime?: number
  /**
   * 设备数
   */
  deviceUserCount: number
  /**
   * 首充金额
   */
  firstRechargeAmount: number
  /**
   * 首充时间
   */
  firstRechargeTime: number
  /**
   * 代充金额
   */
  insteadRechargeAmount?: number
  /**
   * ip数
   */
  ipUserCount: string
  /**
   * 输赢
   */
  profit?: number
  /**
   * 充值金额
   */
  rechargeAmount?: number
  /**
   * 状态【用户状态：0正常，1完全锁定，2间接锁定 3.新用户】
   */
  status: number
  /**
   * 用户id
   */
  userId?: number
  /**
   * 账号名称
   */
  userName?: string
  /**
   * 有效投注金额
   */
  validBetAmount?: number
  /**
   * vip等级，大于0,代表有效用户
   */
  vipLevel?: number
  /**
   * 提现金额
   */
  withdrawAmount?: number
}
