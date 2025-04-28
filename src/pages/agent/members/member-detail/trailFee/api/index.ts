import http from '@/service'
import { AgentFeeAPI, IGetAgentFeeRequest, IGetAgentFeeResponse } from './types'
import { Records, Result } from '@/service/types'

/**
 * 体验金
 * @param data
 * @returns
 */

// getMemberList(data: IMemberListListRequest) {
//   return http.post<Result<Records<IMemberListListResponse>>>(
//     MemberListAPI.MemberListList,
//     data
//   )
// }
export function getAgentFeeHistory(data: IGetAgentFeeRequest) {
  return http.post<Result<Records<IGetAgentFeeResponse>>>(
    AgentFeeAPI.AgentFeeHistory,
    data
  )
}
