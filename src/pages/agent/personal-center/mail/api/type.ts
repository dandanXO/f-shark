// 查看消息
export enum GETMessageAPI {
  GetAgentMessage = '/message/getNotification',
  getHasbeenReadCount = '/message/getUnReadCount',
  getHasRead = '/message/updateNotificationByRead',
  getAllRead = '/message/allReadByUserId',
}
export interface IGetAgentAllMessageRequest {
  messageType: number
}
export interface IGetAgentAllMessageResponse {
  code: number
  message: string
}

export interface IGetAgentMessageResponse {
  code: number
  data: Data
  message: string
  [property: string]: any
}

export interface IGetAgentMessageRequest {
  messageType: number
  current?: number
  size?: number
}
export type IGetAgentByReadResponse = number

export interface IGetAgentByReadRequest {
  [property: string]: any
}

export interface IGetAgentUnreadResponse {
  code?: number
  data?: number
}
export interface IGetAgentUnreadRequest {
  id?: number
  ids?: number[]
  messageType: number
}

export interface Data {
  current: number
  pages: number
  records: IGetAgentRecord[]
  size: number
  total: number
  totalType: number
  [property: string]: any
}

export interface IGetAgentRecord {
  createTime?: number
  id: number

  linkParameters: string
  message: string

  messageType: number

  status?: number
  title: string
  /**
   * 更新时间
   */
  updateTime?: number
  [property: string]: any
}

export interface IGetNoticeRecord {
  createTime?: number
  id: number

  linkParameters: string
  message: string

  messageType: number

  status?: number
  title: string
  /**
   * 更新时间
   */
  updateTime?: number
  [property: string]: any
}
