import http from '@/service'
import {
  AgentChangeRecordAPI,
  IAgentChangeRecordRequest,
  AccountChange,
  IBalanceTypeRequest,
  IBalanceTypeResponse,
} from './types'
import { Result, Records } from '@/service/types'

export function getAgentChangeRecord(request: IAgentChangeRecordRequest) {
  return http.post<Result<Records<AccountChange>>>(
    AgentChangeRecordAPI.AgentChangeRecord,
    request
  )
}

export async function getbalanceType(request: IBalanceTypeRequest) {
  const { data } = await http.post<Result<IBalanceTypeResponse>>(
    '/fund/userAccount/balanceTypes',
    request,
    { params: { userId: request.userId } }
  )
  return data
}

export async function getProxySubType() {
  const { data } = await http.post<Result<IBalanceTypeResponse>>(
    '/fund/userAccount/proxySubTypes'
  )
  return data
}
