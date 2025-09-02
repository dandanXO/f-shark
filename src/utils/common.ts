/**
 *  金额过滤器
 * @param value   金额
 * @param options   配置项
 * @param options.symbol 是否显示符号
 * @param options.absoult 是否取绝对值
 * @returns
 */
export function amountFilter(
  value: number | string = 0,
  options: { symbol?: boolean; digit?: number; absoult?: boolean } = {
    symbol: false,
    digit: 2,
    absoult: false,
  }
): string {
  const { symbol = false, absoult = false, digit = 2 } = options

  if (value === null || value === undefined || value === '') {
    return '0.00'
  }
  // 正则 表达式匹配数字 可选的一个正负号，整数或小数
  const validNumberRegex = /^[+-]?(\d+(\.\d*)?|\.\d+)$/
  if (!validNumberRegex.test(String(value))) {
    return digit === 0 ? '0' : '0.' + '0'.repeat(digit)
  }

  let processedValue = 0
  // 如果是以 - 号开头的字符串，则转换为负数
  if (typeof value === 'string' && value.startsWith('-')) {
    processedValue = -Number(value.slice(1))
  } else {
    processedValue = Number(value)
  }

  if (isNaN(processedValue)) {
    return digit === 0 ? '0' : '0.' + '0'.repeat(digit)
  }

  const wasNegative = processedValue < 0

  if (absoult) {
    processedValue = Math.abs(processedValue)
  }
  const shouldShowPlus = symbol && processedValue > 0
  const prefix = shouldShowPlus ? '+' : ''

  // 正数向下取整，负数向上取整
  let amount = 0
  if (absoult || !wasNegative) {
    // amount = floor(processedValue)
    amount = processedValue
  } else {
    // amount = Math.ceil(processedValue)
    amount = processedValue
  }

  // 🔧 修复：处理 -0 的情况
  // if (amount === 0) {
  //   amount = 0 // 强制转换 -0 为 0
  // }

  return (
    prefix +
    amount.toLocaleString('en-US', {
      minimumFractionDigits: digit,
      maximumFractionDigits: digit,
    })
  )
}
