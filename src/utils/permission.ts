import { localCache } from '@fenix/sdk/dist/utils/cache'

export function rechargeForOthersPermission() {
  const userData = localCache.getCache('user')
  if (
    userData.hasOwnProperty('agentAuthList') &&
    userData?.agentAuthList.includes(1)
  )
    return true
  return false
}

export function rechargeForOwnPermission() {
  const userData = localCache.getCache('user')
  if (
    userData.hasOwnProperty('agentAuthList') &&
    userData?.agentAuthList.includes(2)
  )
    return true
  return false
}

export function withdrawPermission() {
  const userData = localCache.getCache('user')
  if (
    userData.hasOwnProperty('agentAuthList') &&
    userData?.agentAuthList.includes(3)
  )
    return true
  return false
}

export function createAgentPermission() {
  const userData = localCache.getCache('user')
  if (
    userData.hasOwnProperty('agentAuthList') &&
    userData?.agentAuthList.includes(4)
  )
    return true
  return false
}
