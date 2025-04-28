import http from '@/service'
import {
  BetHistoryAPI,
  IBetHistoryRequest,
  IBetHistoryResponse,
  IBetSingleListRequest,
  IBetSingleListResponse,
} from './types'
import { Result, Records } from '@/service/types'

export function getBetHistory(data: IBetHistoryRequest) {
  return http.get<Result<IBetHistoryResponse>>(BetHistoryAPI.BetHistory, {
    params: data,
  })
}

export function getBetSingleList(data: IBetSingleListRequest) {
  return http.post<Result<Records<IBetSingleListResponse>>>(
    BetHistoryAPI.betSingleList,
    data
  )
}
