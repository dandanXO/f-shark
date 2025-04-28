// api
export enum UserAPI {
  Login = '/client/login/account',
}

export interface ILoginRequest {
  /**
   * 密码
   */
  password: string
  /**
   * 用户名
   */
  userName: string

  agentFlag?: number
}

export interface ILoginResponse {
  /**
   * ID
   */
  adminId: number
  createTime: number
  /**
   * 创建者
   */
  creator: string
  /**
   * 岗位ID
   */
  jobId: number
  /**
   * 岗位名字
   */
  jobName: string
  lastOperator: string
  /**
   * 密码
   */
  password: string
  /**
   * 备注
   */
  remark: string
  /**
   * 状态
   */
  status: number
  token: string
  updateTime: number
  /**
   * 用户名
   */
  username: string
}
