import http from '@/service'
import {
  RechargHistoryAPI,
  IRechargHistoryRequest,
  IRechargHistoryResponse,
} from './types'
import { Records, Result } from '@/service/types'

export function getRechargHistory(data: IRechargHistoryRequest) {
  return http.post<Result<Records<IRechargHistoryResponse>>>(
    RechargHistoryAPI.RechargHistory,
    data
  )
}
