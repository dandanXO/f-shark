export const withdrawalStatusOptions = [
  { value: 0, label: '自动风控待审核' },
  { value: 1, label: '风控自动审核通过' },
  { value: 2, label: '风控自动审核未通过' },
  { value: 3, label: '风控人工审核通过' },
  { value: 4, label: '风控人工审核未通过' },
  { value: 5, label: '风控人工审核搁置' },
  { value: 6, label: '三方自动出款中' },
  { value: 7, label: '三方自动出款成功' },
  { value: 8, label: '三方自动出款失败' },
  { value: 9, label: '三方手动出款中' },
  { value: 10, label: '三方手动出款成功' },
  { value: 11, label: '三方手动出款失败' },
  { value: 12, label: '强制审核中' },
  { value: 13, label: '强制审核成功' },
  { value: 14, label: '强制审核拒绝' },
  { value: 30, label: '出款成功' },
  { value: 31, label: '出款失败' },
]

export const depositStatusOptions = [
  { value: 0, label: '待支付' },
  { value: 1, label: '支付成功' },
  { value: 2, label: '超时撤销' },
  { value: 3, label: '会员撤销' },
  { value: 4, label: '补单审核中' },
  { value: 5, label: '补单审核通过' },
  { value: 6, label: '补单审核未通过' },
]
