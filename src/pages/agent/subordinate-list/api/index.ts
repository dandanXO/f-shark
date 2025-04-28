import http from '@/service'
import { ICreatAgentRequest, ICreatAgentResponse, IGetSubordinateListRequest, IGetSubordinateListResponse, SubordinateListAPI } from './types'
import { Records, Result } from '@/service/types'

/**
 * 获取下级代理列表
 * @param params
 * @returns
 */
export function getSubordinateList(data: IGetSubordinateListRequest) {
  return http.post<Result<Records<IGetSubordinateListResponse>>>(
    SubordinateListAPI.GetSubordinateList,
    data
  )
}

/**
 * 新建代理
 * @param data
 * @returns
 */
export function creatAgent(data: ICreatAgentRequest) {
  return http.post<ICreatAgentResponse>(SubordinateListAPI.CreatAgent, data)
}
