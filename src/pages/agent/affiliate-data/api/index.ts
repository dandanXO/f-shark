import http from '@/service'
import { Records, Result } from '@/service/types'
import {
  AffiliateDataAPI,
  IAffiliateStatisticListRequest,
  IAffiliateStatisticListResponse,
  ICreatAgentRequest,
  ICreatAgentResponse,
} from './types'

export const getAffiliateStatisticList = (
  data: IAffiliateStatisticListRequest
) => {
  return http.post<Result<Records<IAffiliateStatisticListResponse>>>(
    AffiliateDataAPI.AffiliateStatisticList,
    data
  )
}
/**
 * 新建代理
 * @param data
 * @returns
 */
export function creatAgent(data: ICreatAgentRequest) {
  return http.post<ICreatAgentResponse>(AffiliateDataAPI.CreatAgent, data)
}
