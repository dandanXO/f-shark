import http from '@/service'
import {
  GETMessageAPI,
  IGetAgentMessageResponse,
  IGetAgentMessageRequest,
  IGetAgentByReadRequest,
  IGetAgentUnreadResponse,
  IGetAgentUnreadRequest,
  IGetAgentAllMessageRequest,
  IGetAgentAllMessageResponse,
} from './type'
import { Result } from '@/service/types'

// 查看消息
export function getAgentMessageList(data: IGetAgentMessageRequest) {
  return http.get<Result<IGetAgentMessageResponse>>(
    GETMessageAPI.GetAgentMessage,
    { params: data }
  )
}

// 获取未读数量
export function getHasBeenReadCount(data: IGetAgentByReadRequest) {
  return http.get<IGetAgentUnreadResponse>(GETMessageAPI.getHasbeenReadCount, {
    params: data,
  })
}

// 已读
export function getHasRead(data: IGetAgentUnreadRequest) {
  let params = `?messageType=${data.messageType}`
  if (data?.id) {
    params += `&id=${data.id}`
  }
  return http.post<IGetAgentUnreadResponse>(
    GETMessageAPI.getHasRead + params,
    null,
    {}
  )
}

// 全部已读
export function geAllReadCount(data: IGetAgentAllMessageRequest) {
  return http.post<IGetAgentAllMessageResponse>(GETMessageAPI.getAllRead, data)
}
