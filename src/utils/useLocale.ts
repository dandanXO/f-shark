import defaultLocale from '../locale'
import merge from 'lodash/merge'
import { localCache } from '@fenix/sdk/dist/utils/cache'
function useLocale(locale = null) {
  // const { lang } = useContext(GlobalContext)
  const lang = localCache.getCache('lang') || 'en-US'

  return merge(defaultLocale[lang], (locale || defaultLocale)[lang]) || {}
}

export default useLocale
