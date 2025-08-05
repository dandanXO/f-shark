import { Message, Modal } from '@arco-design/web-react'
import { cache, domain } from '@fenix/sdk'
import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios'
import { downloadExcel } from '@/utils/request/download'
import { ErrorCode } from './constants'

// import { getApiHost } from '@fenix/sdk/dist/utils/domain'
const { localCache } = cache
const service = axios.create({
  timeout: 15000,
})
const isDownloadExcel = (contentType) => {
  return (
    contentType &&
    contentType.includes(
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    )
  )
}

// request interceptor
service.interceptors.request.use(
  (config: AxiosRequestConfig) => {
    // do something before request is sent
    // 获取本地存储的token，若存在附加在请求头上
    const token = localCache.getCache('token')
    const deviceId = localCache.getCache('deviceId') || 'UNKNOW'
    config.baseURL = domain.getApiHost()
    if (deviceId) {
      config.headers['device-id'] = deviceId
    }
    if (token) {
      // let each request carry token
      // ['Authorization'] is a custom headers key
      // please modify it according to the actual situation
      // 在这里附加令牌
      config.headers.Authorization = token
    }
    const lang = localCache.getCache('lang')
    const languages = {
      'zh-CN': 'CMN',
      'en-US': 'ENG',
      'vi-VN': 'VN',
    }
    const lanCode = languages[lang] || 'CMN'
    config.headers.Lang = lanCode
    // 统计设备端 0 pc
    config.headers['os-type'] = '0'
    return config
  },
  (error: AxiosError) => {
    // do something with request error
    console.log(error) // for debug
    return Promise.reject(error)
  }
)
service.interceptors.response.use(
  (response: AxiosResponse) => {
    const contentType = response.headers['content-type']
    // 成功响应
    if (
      [ErrorCode.Success, ErrorCode.LoginErrorLimit].includes(
        response.data?.code
      )
    ) {
      return Promise.resolve(response.data)
    } else if (isDownloadExcel(contentType)) {
      // 导出 excel 文件流
      downloadExcel(response)
    } else if (response.data?.code === ErrorCode.UserPasswordError)
      // 重設密碼
      return { data: false }
    else {
      // 失败响应
      Message.error(response.data?.message || 'token 失效')
      if (
        [
          ErrorCode.UserNotExist,
          ErrorCode.TokenExpired,
          ErrorCode.UserKickedOut,
          ErrorCode.UserNamePasswordWrong,
          ErrorCode.TokenExpiredM,
          ErrorCode.UserKickedOutM,
        ].includes(response.data?.code)
      ) {
        // 清除过期令牌
        localCache.clearCache(['deviceId', 'endpoint'])
        localCache.setCache('userStatus', 'logout')
        if (window.location.pathname !== '/login') {
          window.location.href = '/login'
        }
      }
      return Promise.reject(response.data)
    }
  },
  (error: AxiosError) => {
    // 根据状态码决定错误处理方式：
    // 403-需要重新登陆
    console.log('err' + error) // for debug

    // 处理 HTTP 网络错误
    let message = ''
    // HTTP 状态码
    const status = error.response?.status
    switch (status) {
      case 401:
        message = error.response?.data?.message || 'token失效 请重新登陆'
        Modal.confirm({
          title: '没有权限',
          content: message,
          okText: '去登陆',
          cancelText: '取消',
          onOk: () => {
            // 清除过期令牌
            localCache.clearCache(['deviceId', 'endpoint'])
            localCache.setCache('userStatus', 'logout')
            // 去登陆页面
            window.location.href = '/login'
          },
        })
        break
      case 403:
        message = error.response?.data?.message || '拒绝访问'
        break
      case 404:
        message = error.response?.data?.message || '请求地址错误'
        break
      case 500:
        message = error.response?.data?.message || '服务器故障'
        break
      default:
        message = error.response?.data?.message || '网络连接故障'
    }
    Message.error(message)
    return Promise.reject(error)
  }
)

export default service
