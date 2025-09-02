import dayjs from 'dayjs'

export const defaultRangePickerValue = [
  dayjs().subtract(29, 'days').startOf('d'),
  dayjs().endOf('d'),
] as any

export interface MemberRow {
  id: string
  account: string
  vipLevel: string
  isActive: boolean
  firstDeposit: number
  recharge: number
  proxyDeposit: number
  withdraw: number
  createdAt: string
  lastLoginAt: string
}

export type DetailView =
  | 'overview'
  | 'proxy'
  | 'withdraw'
  | 'recharge'
  | 'winloss'
  | 'orderCount'

export interface ProxyRecord {
  time: string
  amount: number
  orderNo: string
  remark?: string
  status: '成功' | '失敗'
}
export interface WithdrawRecord {
  id: string
  time: string
  amount: number
  status: '成功' | '失敗'
}
export interface RechargeRecord {
  id: string
  time: string
  amount: number
  status: '成功' | '失敗'
}
export interface WinLossDetailRow {
  time: string
  gameType: string
  betAmount: number
  validAmount: number
  winLoss: number
}
export interface OrderCountRow {
  gameName: string
  count: number
}

export interface GameSummaryRow {
  gameId: string
  gameName: string
  betAmount: number
  validAmount: number
  winLoss: number
}
export interface GameOrderRow {
  orderNo: string
  time: string
  platform: string
  betAmount: number
  validAmount: number
  winLoss: number
}

export type Pager = { page: number; pageSize: number; total: number }
export const DEFAULT_PAGE_SIZE = 10

// 代充彈窗相關
export type ProxyOperationType = '代充'

export interface ProxyQuota {
  balance: number // 代充餘額
  credit: number // 额度金
  currency: string // 幣別顯示
  expireAt: string // 逾期時間
}

export interface ProxySubmitPayload {
  opType: ProxyOperationType
  accounts: string[] // 可批量
  amount: number // 金額
  fee?: number // 手續費（金額）
  remark?: string
}
