// api
export enum DownloadApi {
  del = '/get/delExport',
  delAll = '/get/delAllExport',
}

export interface IBalanceTypeRequest {
  id?: number
}

export interface IBalanceTypeResponse {
  code: number
  name: string
}
