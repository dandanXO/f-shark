/**
 *  金额过滤器
 * @param value   金额
 * @param options   配置项
 * @param options.symbol 是否显示符号
 * @param options.absoult 是否取绝对值
 * @returns
 */
export function amountFilter(
  value = 0,
  options: { symbol?: boolean; absoult?: boolean } = {
    symbol: false,
    absoult: false,
  }
): string {
  const { symbol, absoult } = options
  const isPositive = value > 0
  const prefix = symbol && isPositive ? '+' : ''

  // 正数向下取整，负数向上取整
  let amount = isPositive ? Math.floor(value) : Math.ceil(value)
  if (absoult) {
    amount = Math.abs(amount)
  }
  return prefix + amount.toLocaleString()
}

export const sleep = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms))
