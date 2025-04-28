import http from '@/service'
import {
  AgentRechargHistoryAPI,
  IAgentRechargHistoryRequest,
  IAgentRechargHistoryResponse,
} from './types'
import { Records, Result } from '@/service/types'

export function getAgentRechargHistory(data: IAgentRechargHistoryRequest) {
  return http.post<Result<Records<IAgentRechargHistoryResponse>>>(
    AgentRechargHistoryAPI.AgentRechargHistory,
    data
  )
}
