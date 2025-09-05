import dayjs from 'dayjs'

export const defaultRangePickerValue = [
  dayjs().subtract(29, 'days').startOf('d').valueOf(),
  dayjs().endOf('d').valueOf(),
]

export interface MemberRow {
  id: string
  account: string
  userName: string
  vipLevel: string
  status: boolean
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
  status: '成功' | '失败'
}
export interface WithdrawRecord {
  id: string
  time: string
  amount: number
  status: '成功' | '失败'
}
export interface RechargeRecord {
  id: string
  time: string
  amount: number
  status: '成功' | '失败'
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

export interface ProxyQuota {
  balance: number
  credit: number
  currency: string
  expireAt: string
}

export interface ProxySubmitPayload {
  opType: ProxyOperationType
  accounts: string[]
  amount: number
  fee?: number
  remark?: string
}

enum GameType {
  sport = 1,
  live = 2,
  boardGame = 3,
  slots = 4,
  lottery = 5,
  eSport = 6,
  fish = 7,
  cockFight = 8,
}

export const gameTypeOptions = () => [
  {
    value: GameType.sport,
    label: '体育',
  },
  {
    value: GameType.live,
    label: '真人',
  },
  {
    value: GameType.boardGame,
    label: '棋牌',
  },
  {
    value: GameType.slots,
    label: '电子',
  },
  {
    value: GameType.lottery,
    label: '彩票',
  },
  {
    value: GameType.eSport,
    label: '电竞',
  },
  {
    value: GameType.fish,
    label: '捕鱼',
  },
  {
    value: GameType.cockFight,
    label: '斗鸡',
  },
]
