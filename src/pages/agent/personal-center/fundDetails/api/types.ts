// api
export enum AgentChangeRecordAPI {
  AgentChangeRecord = '/agent/user/accountChangeList',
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
  subTypes?: number[]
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
