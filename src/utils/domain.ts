import { getDomains } from '@/service/common'
import { domain } from '@fenix/sdk'
import { getAwsHost } from '@fenix/sdk/dist/utils/domain'
// import { getAwsHost, endpoints as DOMAINS } from '@fenix/sdk/dist/utils/domain'
import axios from 'axios'
import defaultBannerImage from '@/assets/default/banner.png'

const DOMAINS = domain.endpoints

/**
 * Domains filter
 * @param url
 * @param [defaultSubdomains]
 * @returns
 */
export function domainFilter(
  url: string,
  defaultSubdomains = '',
  isFilterSubdomains: boolean = false
) {
  if (!url || url.length <= 0) {
    return defaultBannerImage
  }
  const newMainDomain = new URL(getAwsHost()).hostname.replace('s.', '')
  try {
    // 尝试创建一个 URL 对象
    const urlObj = new URL(url)
    // 提取子域名部分
    const subdomains = isFilterSubdomains
      ? ''
      : urlObj.hostname.split('.').slice(0, -2).join('.')
    // 构建新的主机名，保留子域名
    const newHostname = subdomains
      ? `${subdomains}.${newMainDomain}`
      : newMainDomain
    // 设置新的主机名
    urlObj.hostname = newHostname
    // 返回修改后的 URL 字符串
    return urlObj.href
  } catch (e) {
    // 如果 URL 无效（没有主机部分），则使用默认的协议 https:
    const defaultProtocol = 'https:'
    // 确保路径以斜杠开头
    const path = url.startsWith('/') ? url : '/' + url
    const preSubdomains = defaultSubdomains ? `${defaultSubdomains}.` : ''
    // 如果 URL 没有主机部分，则直接使用默认的主机名
    // 构建完整的 URL
    return `${defaultProtocol}//${preSubdomains}${newMainDomain}${path}`
  }
}

/**
 * Checks domains for availability.
 * @param domains
 * @returns
 */
export async function checkDomains() {
  const defaultProdDomains =
    import.meta.env.VITE_APP_ENV === 'production'
      ? DOMAINS.map((item: string) => `https://client-api.${item}`)
      : []
  const domainRes = await getDomains()
  const domains = domainRes.data
    .filter((item) => item.type === 6 && item.url)
    .map((item) => item.url as string)
  // defaultProdDomains和 domains合并去重
  const allDomains = Array.from(new Set([...defaultProdDomains, ...domains]))
  const requests = allDomains.map((domain) => {
    return axios
      .head(domain + '/user/check/status?agentFlag=1')
      .then((response) => {
        // 如果状态码不是200，返回域名和状态码
        if (response.status !== 200) {
          return { domain, status: response.status }
        }
        return null // 请求成功且状态码为200，返回null
      })
      .catch((error) => {
        // 请求失败，返回域名和错误状态码或网络错误
        return {
          domain,
          status: error.response ? error.response.status : 'Network Error',
        }
      })
  })

  // 使用Promise.all同时发起所有请求
  const results = await Promise.all(requests)

  // 过滤掉成功的请求（即那些返回null的请求），只保留有错误的请求
  return results.filter((result) => result !== null)
}
