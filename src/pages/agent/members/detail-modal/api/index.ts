import http from '@/service'
import {
  AgentRechargHistoryAPI,
  IAgentRechargHistoryRequest,
  IAgentRechargHistoryResponse,
  RechargHistoryAPI,
  IRechargHistoryRequest,
  IRechargHistoryResponse,
  WithdrawalHistoryAPI,
  IWithdrawalHistoryRequest,
  IWithdrawalHistoryResponse,
  BetHistoryAPI,
  IBetOrderRequest,
  IBetHistoryRequest,
  IBetHistoryResponse,
  IWithdrawInfoRequest,
  IWithdrawInfo,
  MemberInfoAPI,
  IPaymentInfoRequest,
  IPaymentInfoResponse,
} from './types'
import { Records, Result } from '@/service/types'
import { IPaymentInfo } from '@/pages/agent/recharge-withdraw/api/types'

export function getAgentRechargHistory(data: IAgentRechargHistoryRequest) {
  return http.post<Result<Records<IAgentRechargHistoryResponse>>>(
    AgentRechargHistoryAPI.AgentRechargHistory,
    data
  )
}

export function getRechargHistory(data: IRechargHistoryRequest) {
  return http.post<Result<Records<IRechargHistoryResponse>>>(
    RechargHistoryAPI.RechargHistory,
    data
  )
}

export function getWithdrawalHistory(data: IWithdrawalHistoryRequest) {
  return http.post<Result<Records<IWithdrawalHistoryResponse>>>(
    WithdrawalHistoryAPI.WithdrawalHistory,
    data
  )
}

export function getBetHistory(data: IBetHistoryRequest) {
  return http.get<Result<IBetHistoryResponse>>(BetHistoryAPI.BetHistory, {
    params: data,
  })
}

export function getOrders(data: IBetOrderRequest) {
  return http.post<Result<Records<any>>>(BetHistoryAPI.betOrder, data)
}

export function getWithdrawInfo(data: IWithdrawInfoRequest) {
  return http.post<Result<IWithdrawInfo>>(
    WithdrawalHistoryAPI.GetWithdrawInfo,
    data
  )
}

export function getPaymentInfo(data: IPaymentInfoRequest) {
  return http.post<Result<IPaymentInfoResponse>>(
    MemberInfoAPI.PaymentInfo,
    data
  )
}
