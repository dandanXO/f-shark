import http from '@/service'
import { UserAPI, ILoginRequest, ILoginResponse } from '@/pages/login/api/types'
import { Result } from '@/service/types'

/**
 * 登录接口
 * @param data
 * @returns
 */
export function login(data: ILoginRequest, agentFlag = 1) {
  // 在请求数据中添加 agentFlag 字段
  const requestData = { ...data, agentFlag }
  return http.post<Result<ILoginResponse>>(UserAPI.Login, requestData)
}
