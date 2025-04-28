// api
export enum AgentFeeAPI {
  AgentFeeHistory = '/agent/user/memberAccountChangeList',
}

export interface IGetAgentFeeRequest {
  /**
   * 直属会员用户id
   */
  memberUserId: number
  /**
   * 子类型,4002:体验金
   */
  subTypes: number[]
}

export interface IGetAgentFeeResponse {
  code: number
  data: Data
  message: string
  [property: string]: any
}

export interface Data {
  current: number
  pages: number
  records: Record[]
  size: number
  total: number
  totalType: number
  [property: string]: any
}

export interface Record {
  /**
   * 金额
   */
  amount: number
  amountAfter: number
  amountBefore: number
  changeType: number
  coin: string
  /**
   * 创建时间
   */
  createTime: number
  /**
   * 订单id
   */
  orderId: string
  remark: string
  status: number
  subType: number
  type: number
  updateTime: number
  userId: number
  walletType: number
  [property: string]: any
}
