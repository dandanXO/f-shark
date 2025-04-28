// 检查接口可用性
export async function checkEndpoint(endpoint: string) {
  try {
    const response = await fetch(endpoint + '/user/check/status') // 健康检查路径
    if (response.ok) {
      return true
    } else {
      return false
    }
  } catch (error) {
    return false
  }
}
