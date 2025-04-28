export interface Result<T = any> {
  code: number
  data: T
  message: string
}

export interface Records<T = any> {
  map(
    arg0: (item: any, index: number) => JSX.Element
  ): import('react').ReactNode
  current: number
  pages: number
  records: T[]
  size: number
  total: number
  totalType: number
}

/**
 * 币种
 */
export enum Coin {
  Usdt = 'USDT',
  Vnd = 'VND',
}

export interface PaginationResult<T> {
  current: number
  total: number
  validBetAmount: number
  profit: number
  records: T
  pages: number
}
