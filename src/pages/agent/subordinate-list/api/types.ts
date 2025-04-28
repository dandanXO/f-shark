// api
export enum SubordinateListAPI {
  GetSubordinateList = '/agent/user/subAgentList',
  CreatAgent = '/agent/user/createAgent',
}

export interface IGetSubordinateListRequest {
  /**
   * 分页-当前页
   */
  current: number
  /**
   * 注册时间-开始
   */
  registerTimeBegin: number
  /**
   * 注册时间-结束
   */
  registerTimeEnd: number
  /**
   * 分页-页大小
   */
  size: number
}

export interface IGetSubordinateListResponse {
  /**
   * 账户余额
   */
  accountBalance: number
  /**
   * 代理权限
   */
  agentAuth?: string
  /**
   * 代理创建方式 0：后台 1：代理
   */
  agentCreateType?: number
  /**
   * 归属部门
   */
  agentDepName?: string
  /**
   * 余额对应的币种
   */
  coin: string
  /**
   * 注册时间
   */
  createTime?: number
  /**
   * 创建人
   */
  createUserName?: string
  /**
   * 上级代理
   */
  parents?: {
    /**
     * 用户id
     */
    userId: number
    /**
     * 用户账号
     */
    userName?: string
  }[]
  /**
   * 备注
   */
  remark: string
  /**
   * 状态，0:正常  >0:禁用
   */
  status?: number
  /**
   * 代理id
   */
  userId?: number
  /**
   * 代理账号
   */
  userName?: string
}

export interface ICreatAgentRequest {
  /**
   * 所属国家
   */
  countryId: string
  /**
   * 下级代理密码
   */
  password: string
  /**
   * 区号
   */
  telArea: string
  /**
   * 手机号
   */
  telephone: string
  /**
   * 下级代理用户名
   */
  userName: string
}

export type ICreatAgentResponse = boolean
