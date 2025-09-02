// src/pages/agent/members/api/fetchers.ts
import {
  DEFAULT_PAGE_SIZE,
  MemberRow,
  GameSummaryRow,
  GameOrderRow,
  Pager,
  // 子頁用到的型別
  ProxyRecord,
  WithdrawRecord,
  RechargeRecord,
  WinLossDetailRow,
  OrderCountRow,
} from '../constants'
import { ProxyQuota, ProxySubmitPayload } from '../constants'

const sleep = (ms: number) => new Promise((res) => setTimeout(res, ms))

/** ───────────────── 會員列表（假資料） ───────────────── */
export async function fetchMembers(params: {
  dateFrom?: string
  dateTo?: string
  keyword?: string
  vip?: string
  isActive?: 'all' | 'yes' | 'no'
  page?: number
  pageSize?: number
}): Promise<{ list: MemberRow[]; pager: Pager }> {
  await sleep(200)
  const { page = 1, pageSize = DEFAULT_PAGE_SIZE } = params
  const seed: MemberRow[] = Array.from({ length: 38 }).map((_, i) => ({
    id: `u${1000 + i}`,
    account: `Adam${123 + (i % 7)}`,
    vipLevel: `VIP${i % 4}`, // VIP0~VIP3
    isActive: i % 3 !== 2,
    firstDeposit: 10000,
    recharge: 10000,
    proxyDeposit: 10000,
    withdraw: 10000,
    createdAt: '2025/08/05 20:33:17',
    lastLoginAt: '2025/08/05 20:33:17',
  }))
  const start = (page - 1) * pageSize
  return {
    list: seed.slice(start, start + pageSize),
    pager: { page, pageSize, total: seed.length },
  }
}

/** ───────────────── 會員詳情：上半部概覽（假資料） ───────────────── */
export async function fetchMemberOverview(params: { memberId: string }) {
  await sleep(120)
  return {
    registerAt: '2025/06/15 20:23:17',
    lastLoginAt: '2025/08/15 20:23:17',
    channel: 'X渠道/某某廣告計劃',
    firstDeposit: 88,
    proxyAmount: 222_222,
    rechargeAmount: 222_222,
    withdrawAmount: 222_222,
    winLoss: -222_222,
    orderCount: 156,
  }
}

/** ───────────────── 會員詳情：代充記錄（假資料） ───────────────── */
export async function fetchProxyRecords(params: {
  memberId: string
  page?: number
  pageSize?: number
  dateFrom?: string
  dateTo?: string
}): Promise<{ list: ProxyRecord[]; pager: Pager }> {
  await sleep(180)
  const { page = 1, pageSize = DEFAULT_PAGE_SIZE } = params
  const rows: ProxyRecord[] = Array.from({ length: 26 }).map((_, i) => ({
    time: '2025/08/15 20:23:17',
    amount: i % 3 ? 10000 : 500,
    orderNo: `PMSP2025${(100000 + i).toString()}K9U4I`,
    remark: '代充說明',
    status: i % 4 === 0 ? '失敗' : '成功',
  }))
  const start = (page - 1) * pageSize
  return {
    list: rows.slice(start, start + pageSize),
    pager: { page, pageSize, total: rows.length },
  }
}

/** ───────────────── 會員詳情：提現記錄（假資料） ───────────────── */
export async function fetchWithdrawRecords(params: {
  memberId: string
  page?: number
  pageSize?: number
  dateFrom?: string
  dateTo?: string
}): Promise<{ list: WithdrawRecord[]; pager: Pager }> {
  await sleep(180)
  const { page = 1, pageSize = DEFAULT_PAGE_SIZE } = params
  const rows: WithdrawRecord[] = Array.from({ length: 18 }).map((_, i) => ({
    id: `w${i}`,
    time: '2025/08/15 20:23:17',
    amount: i % 2 ? 600 : 5000,
    status: i % 5 === 0 ? '失敗' : '成功',
  }))
  const start = (page - 1) * pageSize
  return {
    list: rows.slice(start, start + pageSize),
    pager: { page, pageSize, total: rows.length },
  }
}

/** ───────────────── 會員詳情：充值記錄（假資料） ───────────────── */
export async function fetchRechargeRecords(params: {
  memberId: string
  page?: number
  pageSize?: number
  dateFrom?: string
  dateTo?: string
}): Promise<{ list: RechargeRecord[]; pager: Pager }> {
  await sleep(180)
  const { page = 1, pageSize = DEFAULT_PAGE_SIZE } = params
  const rows: RechargeRecord[] = Array.from({ length: 20 }).map((_, i) => ({
    id: `r${i}`,
    time: '2026/06/15 20:23:17',
    amount: i % 3 ? 500 : 5000,
    status: i % 4 === 0 ? '失敗' : '成功',
  }))
  const start = (page - 1) * pageSize
  return {
    list: rows.slice(start, start + pageSize),
    pager: { page, pageSize, total: rows.length },
  }
}

/** ───────────────── 會員詳情：輸贏詳情（假資料） ───────────────── */
export async function fetchWinLossDetail(params: {
  memberId: string
  page?: number
  pageSize?: number
  dateFrom?: string
  dateTo?: string
}): Promise<{ list: WinLossDetailRow[]; pager: Pager }> {
  await sleep(180)
  const { page = 1, pageSize = DEFAULT_PAGE_SIZE } = params
  const rows: WinLossDetailRow[] = Array.from({ length: 30 }).map((_, i) => ({
    time: '2025/08/15 20:23:17',
    gameType: ['足球', '電子', '真人', '棋牌'][i % 4],
    betAmount: i % 3 ? 500 : 5000,
    validAmount: i % 3 ? 500 : 5000,
    winLoss: [-5000, -500, 0, -500, -5000, -500, -2000][i % 7],
  }))
  const start = (page - 1) * pageSize
  return {
    list: rows.slice(start, start + pageSize),
    pager: { page, pageSize, total: rows.length },
  }
}

/** ───────────────── 會員詳情：下注單數（假資料） ───────────────── */
export async function fetchOrderCount(params: {
  memberId: string
  dateFrom?: string
  dateTo?: string
}): Promise<{ list: OrderCountRow[] }> {
  await sleep(150)
  return {
    list: [
      { gameName: '皇冠體育', count: 8 },
      { gameName: 'DB電競', count: 7 },
      { gameName: 'IM體育', count: 6 },
      { gameName: 'SABA體育', count: 5 },
      { gameName: 'DG真人', count: 4 },
      { gameName: 'BG真人', count: 3 },
    ],
  }
}

/** ───────────────── 遊戲輸贏明細（第二層，假資料） ───────────────── */
export async function fetchGameSummary(params: {
  memberId: string
  dateFrom?: string
  dateTo?: string
}): Promise<{ list: GameSummaryRow[] }> {
  await sleep(200)
  const list: GameSummaryRow[] = [
    {
      gameId: 'g_sports',
      gameName: '運動投注',
      betAmount: 5000,
      validAmount: 5000,
      winLoss: -5000,
    },
    {
      gameId: 'g_slot',
      gameName: '電子',
      betAmount: 500,
      validAmount: 500,
      winLoss: -500,
    },
    {
      gameId: 'g_baccarat',
      gameName: '百家樂',
      betAmount: 0,
      validAmount: 0,
      winLoss: 0,
    },
  ]
  return { list }
}

/** ───────────────── 指定遊戲駐單紀錄（第三層，假資料） ───────────────── */
export async function fetchGameOrders(params: {
  memberId: string
  gameId: string
  dateFrom?: string
  dateTo?: string
  page?: number
  pageSize?: number
}): Promise<{ list: GameOrderRow[]; pager: Pager }> {
  await sleep(250)
  const { page = 1, pageSize = DEFAULT_PAGE_SIZE } = params

  const rows: GameOrderRow[] = Array.from({ length: 23 }).map((_, i) => ({
    orderNo: `PMSP2025${(100000 + i).toString()}K9U4I`,
    time: '2024-01-12 12:00:05',
    platform: i % 2 ? '電子' : '真人',
    betAmount: 500,
    validAmount: 500,
    winLoss: i === 0 ? -5000 : i === 1 ? -500 : 0,
  }))

  const start = (page - 1) * pageSize
  const list = rows.slice(start, start + pageSize)
  return { list, pager: { page, pageSize, total: rows.length } }
}

// 代充餘額/额度 查詢（假資料）
export async function fetchProxyQuota(params: {
  memberId?: string | null
}): Promise<ProxyQuota> {
  await sleep(120)
  return {
    balance: 8_000_000,
    credit: 8_000_000,
    currency: 'VND',
    expireAt: '2024-02-11 00:00:00',
  }
}

// 代充提交（假提交）
export async function submitProxyOperation(
  payload: ProxySubmitPayload
): Promise<{ ok: boolean }> {
  await sleep(300)
  // 這裡改成你的實際 API 呼叫，例如 axios.post('/proxy/charge', payload)
  console.log('submitProxyOperation payload = ', payload)
  return { ok: true }
}
