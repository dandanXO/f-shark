export enum uploadAPI {
  UploadImage = '/external/image/upload',
}

export interface IUploadImageRequest {
  file: FormData
  uuid?: string
}

export interface Records<T = any> {
  map(
    arg0: (item: any, index: number) => JSX.Element
  ): import('react').ReactNode
  current: number
  pages: number
  records: T[]
  size: number
  total: number
  totalType: number
}

export interface IUploadImageResponse {
  /**
   * 图片地址
   */
  path: string
  /**
   * uuid
   */
  uuid?: string
}
