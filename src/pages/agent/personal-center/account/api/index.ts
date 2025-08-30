import http from '@/service'
import {
  BankInfos,
  PaymentInfosItem,
  RechargeWithdrawAPI,
  IaddCryptoAddressRequest,
  IaddCryptoAddressResponse,
  IdeleteCryptoAddressRequest,
  IdeleteCryptoAddressResponse,
  IgetBindedUsdtListRequest,
  IgetBindedUsdtListResponse,
  IgetUSDTProtocolsRequest,
  IgetUSDTProtocolsResponse,
  IDepositInfosRes,
  IDepositSubmitInsideReq,
  IDepositSubmitInsideRes,
  IDepositSubmitOutsideReq,
  IDepositSubmitOutsideRes,
  ILastDepositCancelReq,
  ILastDepositOrderRes,
  IFundingOrders,
  IFundingOrdersRequest,
  IWithdrawInfo,
  IWithdrawSubmitReq,
  ILastWithdrawOrderRes,
  IAddBankCardRequest,
  IAddBankCardResponse,
  IdeleteBankCardRequest,
  IWithdrawInfoRequest,
} from './types'
import { PaginationResult, Result } from '@/service/types'

// 获取银行卡列表
export function getPaymentInfos({}) {
  return http.post<Result<PaymentInfosItem[]>>(
    RechargeWithdrawAPI.getPaymentInfos,
    {}
  )
}

// 获取平台银行卡列表
export function getPlatformBankInfos({}) {
  return http.post<Result<BankInfos>>(RechargeWithdrawAPI.getBankInfos, {})
}

// 添加银行卡
export function addBankCard(data: IAddBankCardRequest) {
  return http.post<Result<IAddBankCardResponse>>(
    RechargeWithdrawAPI.addBankCard,
    data
  )
}

// 删除银行卡
export function deleteBankCard(data: IdeleteBankCardRequest) {
  return http.post<Result<boolean>>(RechargeWithdrawAPI.deleteBankCard, data)
}

// 用户绑定USDT地址
export function addCryptoAddress(data: IaddCryptoAddressRequest) {
  return http.post<Result<IaddCryptoAddressResponse>>(
    RechargeWithdrawAPI.addCryptoAddress,
    data
  )
}
// 删除已绑定USDT地址
export function deleteCryptoAddress(data: IdeleteCryptoAddressRequest) {
  return http.post<Result<IdeleteCryptoAddressResponse>>(
    RechargeWithdrawAPI.deleteCryptoAddress,
    data
  )
}
// USDT支持协议列表
export function getUSDTProtocols(data: IgetUSDTProtocolsRequest) {
  return http.post<Result<IgetUSDTProtocolsResponse[]>>(
    RechargeWithdrawAPI.getUSDTProtocols,
    data
  )
}
// 用户已绑定USDT列表
export function getBindedUsdtList(data: IgetBindedUsdtListRequest) {
  return http.post<Result<IgetBindedUsdtListResponse[]>>(
    RechargeWithdrawAPI.getBindedUsdtList,
    data
  )
}

// 充值- 用户最后一条充值记录
export function getLastDepositOrder() {
  return http.post<Result<ILastDepositOrderRes>>(
    RechargeWithdrawAPI.GetLastDepositOrder,
    { agentWallet: true }
  )
}

// 充值-商户信息展示
export function getDepositInfos() {
  return http.post<Result<IDepositInfosRes>>(
    RechargeWithdrawAPI.GetDepositInfos,
    {}
  )
}

// 充值提交 - 内部页面
export function depositSubmitInside(data: IDepositSubmitInsideReq) {
  return http.post<Result<IDepositSubmitInsideRes>>(
    RechargeWithdrawAPI.DepositSubmitInside,
    data
  )
}

// 充值提交 - 跳转三方
export function depositSubmitOutside(data: IDepositSubmitOutsideReq) {
  return http.post<Result<IDepositSubmitOutsideRes>>(
    RechargeWithdrawAPI.DepositSubmitOutside,
    data
  )
}

// 充值-用户手动撤销
export function depositCancel(data: ILastDepositCancelReq) {
  return http.post(RechargeWithdrawAPI.DepositCancel, data)
}

// 获取资金明细列表
export function getFundingList(data: IFundingOrdersRequest) {
  return http.post<Result<PaginationResult<IFundingOrders[]>>>(
    RechargeWithdrawAPI.FundingListUrl,
    data
  )
}

// 提现 获取提现信息
export function getWithdrawInfo(data: IWithdrawInfoRequest) {
  return http.post<Result<IWithdrawInfo>>(
    RechargeWithdrawAPI.GetWithdrawInfo,
    data
  )
}

// 提现 用户最后一条提现记录
export function getLastWithdrawOrder() {
  return http.post<Result<ILastWithdrawOrderRes>>(
    RechargeWithdrawAPI.GetLastWithdrawOrder,
    { agentWallet: true }
  )
}

// 提现 submit
export function withdrawSubmit(data: IWithdrawSubmitReq) {
  return http.post(RechargeWithdrawAPI.WithdrawSubmit, data)
}
