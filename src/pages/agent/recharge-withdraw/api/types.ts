// 收款相关
export enum RechargeWithdrawAPI {
  getPaymentInfos = '/fund/withdraw/bank/userList',
  getBankInfos = '/fund/payment/bank/list',
  addBankCard = '/fund/withdraw/bank/bindCard',
  deleteBankCard = '/fund/withdraw/bank/delete',
  addCryptoAddress = '/fund/withdraw/usdt/bindUsdt',
  deleteCryptoAddress = '/fund/withdraw/usdt/delete',
  getUSDTProtocols = '/fund/withdraw/usdt/protocols',
  getBindedUsdtList = '/fund/withdraw/usdt/userList',
  GetDepositInfos = '/fund/recharge/info',
  DepositSubmitInside = '/fund/recharge/transfer',
  DepositSubmitOutside = '/fund/recharge/submit',
  GetLastDepositOrder = '/fund/recharge/status',
  DepositCancel = '/fund/recharge/cancel',
  FundingListUrl = '/fund/userAccount/balances',
  GetWithdrawInfo = '/fund/withdraw/info',
  GetLastWithdrawOrder = '/fund/withdraw/status',
  WithdrawSubmit = '/fund/withdraw/withdraw',
}

export interface PaymentInfosItem {
  createTime: number
  updateTime: number
  bankLogo: string
  cardId: number
  userId: number
  bankId: number
  bankName: string
  name: string
  cardNo: string
  address: string
  status: number
  selected: number
}

export interface BankInfosItem {
  bankId: number
  bankLogo: string
  bankName: string
  bankUrl: string
  coin: string
  max: number
  min: number
  sort: number
  status: number
  updateTime: number
}

export interface BankInfos {
  current: number
  pages: number
  records: BankInfosItem[]
  size: number
  total: number
  totalType: number
}

export interface AddBankFormData {
  name?: string
  cardNo?: string
  bankId?: number
  bankName?: string
  code?: string
  protocol?: string
  address?: string
  nickName?: string
}

export interface IaddCryptoAddressRequest {
  /**
   * 地址
   */
  address?: string
  /**
   * 别名
   */
  nickName?: string
  /**
   * 协议
   */
  protocol?: string
}
export type IaddCryptoAddressResponse = boolean
export interface IdeleteCryptoAddressRequest {
  /**
   * ID
   */
  id: number
  code: number | string
}
export interface IdeleteCryptoAddressResponse {
  /**
   * 收款地址，0xodo8risfsiodsidsdi
   */
  address?: string
  createTime?: number
  id?: number
  /**
   * 别名
   */
  nickName?: string
  /**
   * 协议
   */
  protocol?: string
  /**
   * 选中状态，0：否  1：是
   */
  selected?: number
  /**
   * 状态，0 正常  1已删除
   */
  status?: number
  updateTime?: number
  userId?: number
  /**
   * 用户名
   */
  userName?: string
}
export interface IgetUSDTProtocolsRequest {
  [k: string]: any
}
export interface IgetUSDTProtocolsResponse {
  /**
   * 描述
   */
  message: string
  /**
   * 协议
   */
  protocol: string
}
export interface IgetBindedUsdtListRequest {
  [k: string]: any
}
export interface IgetBindedUsdtListResponse {
  /**
   * 收款地址，0xodo8risfsiodsidsdi
   */
  address?: string
  createTime?: number
  id?: number
  /**
   * 别名
   */
  nickName?: string
  /**
   * 协议
   */
  protocol?: string
  /**
   * 选中状态，0：否  1：是
   */
  selected?: number
  /**
   * 状态，0 正常  1已删除
   */
  status?: number
  updateTime?: number
  userId?: number
  /**
   * 用户名
   */
  userName?: string
}

export interface IDepositInfosRes {
  paymentInfos: IPaymentInfo[]
  isFirst: boolean
}

export interface IPaymentInfo {
  merchantList?: IChannel[]
  /**
   * 支付ID
   */
  paymentId?: number
  /**
   * 支付logo
   */
  paymentLogo?: string
  /**
   * 支付名称
   */
  paymentName?: string
  /**
   * 币种
   */
  coin?: string
  /**
   * 快捷金额
   */
  recommendAmount?: number[]
}

export interface IChannel {
  /**
   * 网银-支持银行列表
   */
  bankList?: string[]
  /**
   * 渠道ID
   */
  channelId?: number
  /**
   * 渠道名称
   */
  channelName?: string
  /**
   * 轮询数量
   */
  cycleCount?: number
  /**
   * 轮询优先级
   */
  cyclePriority?: number
  /**
   * 最大值
   */
  maxAmount?: number
  /**
   * 商户号
   */
  merchantCode?: string
  /**
   * 商户ID
   */
  merchantId?: number
  /**
   * 商户名称
   */
  merchantName?: string
  /**
   * 充值最小值
   */
  minAmount?: number
  /**
   * 是否需要输入姓名
   */
  needName?: boolean
  /**
   * 充值通道ID
   */
  rechargeAppId?: number
  /**
   * 充值每日限额
   */
  rechargeDailyLimit?: number
  /**
   * VIP 等级
   */
  vipLevel?: string[]
  /**
   * 收银台展示方式，true:本平台展示， false:三方平台展示
   */
  innerPay?: boolean
}

export interface IDepositSubmitInsideReq {
  /**
   * 是否代理后台提交，true:代理后台提交，其它地方不用传
   */
  agentWallet?: boolean
  /**
   * 金额
   */
  amount: number
  /**
   * 收银台展示方式，true:本平台展示， false:三方平台展示
   */
  innerPay?: boolean
  name?: string
  /**
   * 支付方式ID
   */
  paymentId: number
  /**
   * 充值通道ID
   */
  rechargeAppId: number
}

export interface IDepositSubmitInsideRes {
  amount: number
  /**
   * 支行
   */
  bankBranchName: string
  /**
   * 平台银行ID
   */
  bankId: number
  bankInfo: IBankInfo
  /**
   * 银行名称
   */
  bankName: string
  /**
   * 卡号
   */
  cardNo: string
  /**
   * 错误码，0：正常 1:系统异常 2：三方异常
   */
  errorCode: number
  /**
   * 姓名
   */
  name: string
  /**
   * 支付方式名称
   */
  paymentName: string
  tradeId: string
}

export interface IDepositSubmitOutsideReq {
  /**
   * 是否代理后台提交，true:代理后台提交，其它地方不用传
   */
  agentWallet?: boolean
  /**
   * 金额
   */
  amount: number
  /**
   * 支付方式ID
   */
  paymentId: number
  /**
   * 充值通道ID
   */
  rechargeAppId: number
  name?: string
}

export interface IDepositSubmitOutsideRes {
  // 三方跳转链接
  redirectUrl?: string
  // 三方HTML代码 用于打开新窗口加载
  html?: string
}

export interface ILastDepositOrderRes {
  /**
   * 金额
   */
  amount: number
  /**
   * 币种
   */
  coin: string
  /**
   * 银行卡信息
   */
  bankInfo?: IBankInfo
  /**
   * 创建时间
   */
  createTime: number
  /**
   * 是否存在未处理订单，true：是  false ：否
   */
  existRecharge: boolean
  /**
   * 订单过期时间
   */
  expiredDate: number
  /**
   * 订单号
   */
  orderId: string
  /**
   * 支付方式ID
   */
  paymentId: number
  /**
   * 支付名称
   */
  paymentName: string
  /**
   * 展示方式， 0:三方收银台, 1: 平台收银台（展示bankInfo）,2:数字货币(展示数字货币信息)
   */
  showType: number
  /**
   * 状态
   */
  status: number
}

export interface IBankInfo {
  /**
   * 收款卡开户行
   */
  bankcardBranch: string
  /**
   * 收款银行名称
   */
  bankcardName: string
  /**
   * 收款卡号
   */
  bankcardNo: string
  /**
   * 附言
   */
  keyword: string
  /**
   * 收款账户人
   */
  owner: string
  /**
   * 二维码
   */
  qrCode: string
}

export interface ILastDepositCancelReq {
  orderId: string
}

// 资金明细订单列表
export interface IFundingOrders {
  /**
   * 发起金额
   */
  amount: number
  /**
   * 币种
   */
  coin: string
  /**
   * 创建时间
   */
  createTime: number
  /**
   * 转出钱包
   */
  fromWalletName?: string
  /**
   * 订单号
   */
  orderId: string
  /**
   * 到帐金额
   */
  realAmount: number
  /**
   * 状态，0：处理中  1：成功 2：失败
   */
  status: number
  /**
   * 子类型ID
   */
  subType?: number
  /**
   * 子类型
   */
  subTypeName: string
  /**
   * 转入钱包名称
   */
  toWalletName: string
  /**
   * 类型，参考资金明细类型接口
   */
  type: number
  updateTime: number
  /**
   * 用户ID
   */
  userId: number
  /**
   * 加/减币
   */
  changeType: number
}

export interface IFundingOrdersRequest {
  coin?: string
  current: number
  size: number
  startTime: number
  endTime: number
  types?: number[]
}

export interface IWithdrawInfoRequest {
  /**
   * 是否代理后台提交，true:代理后台提交，其它地方不用传
   */
  agentWallet?: boolean
}

export interface IWithdrawInfo {
  /**
   * 余额
   */
  balance: number
  /**
   * 银行卡提现是否开启
   */
  bankWithdrawOpen: boolean
  /**
   * 玩家已绑定的银行卡
   */
  cardList: Card[]
  /**
   * 币种
   */
  coin: string
  /**
   * 提现配置
   */
  config?: WithdrawIConfig
  /**
   * 剩余流水
   */
  leftAmount?: number
  /**
   * 手机号
   */
  mobile: string
  /**
   * 真实姓名
   */
  name: string
  /**
   * 是否需要短信验证，这版本没有
   */
  needSms: boolean
  /**
   * 支持数字货币协议
   */
  protocols: string[]
  /**
   * 推荐金额
   */
  recommendAmount: number[]
  usdtRecommendAmount: number[]
  /**
   * 所需流水
   */
  requireAmount: number
  /**
   * 已绑定USDT地址
   */
  usdtList: Usdt[]
  /**
   * 玩家今日提现额度
   */
  withdrawSumAmount?: number
  /**
   * 玩家今日提现次数
   */
  withdrawTimes?: number
  /**
   * 提现限额最小值
   */
  minAmount: number
  /**
   * 提现限额最大值
   */
  maxAmount: number
}

export interface Card {
  address: string
  /**
   * 银行ID
   */
  bankId: number
  bankName: string
  /**
   * 已绑卡主键
   */
  cardId: number
  /**
   * 卡号
   */
  cardNo: string
  createTime: number
  name: string
  /**
   * 是否选中，上次提现使用这张卡则为 ture
   */
  selected: number
  status: number
  updateTime: number
  /**
   * 用户ID
   */
  userId: number
  bankLogo: string
}

export interface WithdrawIConfig {
  /**
   * 币种
   */
  coin: string
  /**
   * 每日提现额度
   */
  dayLimitAmount?: number
  /**
   * 每日提现次数
   */
  dayLimitCount?: number
  operatorName: string
}

export interface Usdt {
  address: string
  createTime: number
  id: number
  nickName: string
  protocol: string
  selected: number
  status: number
  updateTime: number
  userId: number
  userName: string
  name: string
  bankLogo: string
  bankId: number
  bankName: string
  cardId: number
  cardNo: string
}

export interface ILastWithdrawOrderRes {
  /**
   * 金额
   */
  amount: number
  /**
   * 币种
   */
  coin?: string
  bankId: number
  bankName: string
  cardNo: string
  /**
   * 客户端类型
   */
  clientType: number
  /**
   * 创建时间
   */
  createTime: number
  /**
   * 是否存在待处理提现订单
   */
  existWithdraw: boolean
  /**
   * 商户ID
   */
  merchantId: number
  name: string
  orderId: string
  /**
   * 风险类型，0：正常
   */
  riskType: string
  /**
   * 分单操作人
   */
  seperateCreator: string
  /**
   * 分单时间
   */
  seperateDate: number
  /**
   * 分单理由
   */
  seperateReason: string
  /**
   * 状态
   */
  status: number
  updateTime: number
  userId: number
  /**
   * 用户层级
   */
  userLevel: string
  username: string
  /**
   * 用户类型，0：用户  1：代理
   */
  userType: number
  /**
   * VIP层级
   */
  vipLevel: number
  /**
   * 出款方式， 0: 人工打款       1: 自动出款      2: 三方手动出款
   */
  withdrawType: number
  digitalAmount: any
}

export interface IWithdrawSubmitReq {
  /**
   * 是否代理后台提交，true:代理后台提交，其它地方不用传
   */
  agentWallet?: boolean
  amount: number
  cardId?: number
  /**
   * 验证码
   */
  code?: string
  coin: string
  usdtId?: number
}

export interface IAddBankCardRequest {
  /**
   * 银行ID
   */
  bankId: number
  /**
   * 卡号
   */
  cardNo: string
  /**
   * 短信验证码
   */
  code: string
  /**
   * 姓名，银行卡对应真实姓名
   */
  name: string
}

export interface IAddBankCardResponse {
  /**
   * 银行ID
   */
  bankId: number
  bankName: string
  /**
   * 用户绑定卡ID
   */
  cardId: number
  /**
   * 卡号
   */
  cardNo: string
  createTime: number
  /**
   * 真实姓名
   */
  name: string
  updateTime: number
  /**
   * 用户ID
   */
  userId: number
}

export interface IdeleteBankCardRequest {
  /**
   * 用户绑定银行ID
   */
  cardId: number
  /**
   * 短信验证码
   */
  code: string
}
