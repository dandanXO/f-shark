import http from '@/service'
import {
  MemberListAPI,
  IMemberListListRequest,
  IMemberListResponse,
  ICheckMemberListResponse,
  IGetmemberDetailRequest,
  IGetMemberDetailResponse,
  IAddRechargedRequest,
  IAddRechargedResponse,
  IGetSmsCodeRequest,
  IVipLevelList,
} from './types'
import { Records, Result } from '@/service/types'

export function getMemberList(data: IMemberListListRequest) {
  return http.post<Result<Records<IMemberListResponse>>>(
    MemberListAPI.MemberListList,
    data
  )
}

export function getmemberDetail(data: IGetmemberDetailRequest) {
  return http.get<Result<IGetMemberDetailResponse>>(
    MemberListAPI.GetmemberDetail,
    {
      params: data,
    }
  )
}

export function addRecharged(data: IAddRechargedRequest) {
  return http.post<Result<IAddRechargedResponse>>(
    MemberListAPI.AddRecharged,
    data
  )
}

export function getSmsCode(data: IGetSmsCodeRequest) {
  return http.post<Result<string>>(MemberListAPI.Smscode, data)
}

export function checkMemberList() {
  return http.get<ICheckMemberListResponse>(MemberListAPI.CheckMemberList)
}

export function getVipLevelList() {
  return http.post<Result<[IVipLevelList]>>(MemberListAPI.VipLevelList)
}

export function exportMemberList(data) {
  return http.post<Result>(MemberListAPI.ExportMemberList, data)
}

export function getProxyBalance() {
  return http.post<Result>(MemberListAPI.ProxyBalance)
}
