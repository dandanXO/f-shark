import {
  AffiliateDataDetailAPI,
  IAffiliateDataDetailListRequest,
  IAffiliateDataDetailListResponse,
} from './types'
import http from '@/service'
import { Records, Result } from '@/service/types'

export const getAffiliateDataDetailList = (
  data: IAffiliateDataDetailListRequest
) => {
  return http.post<Result<Records<IAffiliateDataDetailListResponse>>>(
    AffiliateDataDetailAPI.AffiliateDataDetailList,
    data
  )
}
