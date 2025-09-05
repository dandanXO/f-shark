// api
export enum DownloadApi {
  del = '/agent/user/get/delExport',
  delAll = '/agent/user/get/delAllExport',
}

export interface IBalanceTypeRequest {
  id?: number
}

export interface IBalanceTypeResponse {
  code: number
  name: string
}
