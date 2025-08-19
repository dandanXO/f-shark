export enum CommonApi {
  GetDeviceId = '/client/get/deviceId',
  GetPlatformMaintain = '/client/game-maintain/platform',
  GetBalance = '/fund/userAccount/proxyBalance',
  GetExportExcelList = '/agent/user/get/exportUsers',
  GetPaymentList = '/fund/payment/list',
  reportDomain = '/client/user/domain/report',
  getDomains = '/client/domain/list',
  FetchUserInfo = '/user/getUserInfo',
  getAddressProtocol = '/fund/withdraw/usdt/addressProtocol',
}

export interface IGetPaymentListRequest {
  [x: string]: any
}

export interface IGetPaymentListResponse {
  /**
   * 币种
   */
  coin: string
  /**
   * 支付ID
   */
  paymentId: number
  /**
   * logo
   */
  paymentLogo: string
  /**
   * 支付名称
   */
  paymentName: string
  /**
   * 快捷金额
   */
  quickAmount: string
  /**
   * 支持充值，true:支付，false 不支持
   */
  rechargeable: boolean
  /**
   * 排序
   */
  sort: number
  /**
   * 状态，0正常，1已禁用
   */
  status: number
  withdrawable: boolean
}

export interface ICommonApiRequest {
  /**
   * 网易易顿token
   */
  token: string
}

export interface ICommonApiResponse {
  /**
   * 设备ID
   */
  deviceId: string
  taskId: string
}

export interface IPlatformMaintainResponse {
  /**
   * 设备，0:PC,1:H5,2:ANDROID,3:IOS
   */
  deviceType?: number[]
  /**
   * 禁用，1:入口
   */
  disableService?: number
  /**
   * 结束时间
   */
  endTime?: number
  /**
   * 开始时间
   */
  startTime?: number
  /**
   * 维护状态，0:无维护 1:维护中
   */
  status: number
  [property: string]: any
}

export interface Response {
  code: number
  data: Data
  message: string
  [property: string]: any
}

export interface IPlatformBalance {
  /**
   * 余额
   */
  balance: number
  /**
   * 币种
   */
  coin: string
}
export interface IGetExportExcelListRequest {
  [k: string]: any
}

export interface IGetExportExcelListResponse {
  /**
   * 路径
   */
  filePath?: string
  id?: number
  /**
   * 状态，1:处理中,2:完成,-1:失败
   */
  status: 1 | 2 | -1
  title?: string
  createTime: number
  code: number

  message: string
  [k: string]: any
}

export interface IReportDomainRequest {
  /**
   * 域名
   */
  domain: string[]
}
export type IReportDomainResponse = boolean

export type IGetDomainsDomainResponse = {
  /**
   * 类型，类型,1:PC,2:H5,3:Image(静态资源),4:WS,5:代理域名,6:api域名
   */
  type?: number
  /**
   * 地址
   */
  url?: string
  [property: string]: any
}[]

export interface IGetUserInfoResponse {
  email: string
  headUrl: string
  createTime?: string
  id: number
  nickName: string
  birthday?: number | string
  sex: number
  telArea: string
  telephone: string
  token: string
  userName: string
  vipLevel: number
  withdrawVal: number
  reallyName: string
}
