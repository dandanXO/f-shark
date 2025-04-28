import http from '@/service'
import { uploadAPI, IUploadImageRequest, IUploadImageResponse } from './types'
import { Result } from '../types'

/**
 * 上传图片接口
 * @param data
 * @returns
 */
export function uploadImage(data: IUploadImageRequest) {
  return http.post<Result<IUploadImageResponse>>(
    uploadAPI.UploadImage,
    data.file,
    {
      headers: { 'Content-Type': 'multipart/form-data' },
      params: {
        uuid: data.uuid,
      },
    }
  )
}
