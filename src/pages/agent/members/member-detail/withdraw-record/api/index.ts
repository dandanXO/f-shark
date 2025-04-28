import http from '@/service'
import {
  WithdrawalHistoryAPI,
  IWithdrawalHistoryRequest,
  IWithdrawalHistoryResponse,
} from './types'
import { Records, Result } from '@/service/types'

export function getWithdrawalHistory(data: IWithdrawalHistoryRequest) {
  return http.post<Result<Records<IWithdrawalHistoryResponse>>>(
    WithdrawalHistoryAPI.WithdrawalHistory,
    data
  )
}
