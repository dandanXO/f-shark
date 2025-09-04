import http from '@/service'
import { DownloadApi, IBalanceTypeRequest, IBalanceTypeResponse } from './types'
import { Result } from '@/service/types'

export async function delExport(request: IBalanceTypeRequest) {
  const { data } = await http.post<Result<IBalanceTypeResponse>>(
    DownloadApi.del,
    request
  )
  return data
}

export async function delExportAll() {
  const { data } = await http.post<Result<IBalanceTypeResponse>>(
    DownloadApi.delAll
  )
  return data
}
