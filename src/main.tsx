import './style/global.less'
import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { createStore } from 'redux'
import { Provider } from 'react-redux'
import { ConfigProvider } from '@arco-design/web-react'
import zhCN from '@arco-design/web-react/es/locale/zh-CN'
import enUS from '@arco-design/web-react/es/locale/en-US'
import viVN from '@arco-design/web-react/es/locale/vi-VN'
import zhTW from '@arco-design/web-react/es/locale/zh-TW'
import { BrowserRouter, Switch, Route } from 'react-router-dom'
import rootReducer from './store'
import PageLayout from './layout'
import { GlobalContext } from './context'
import Login from './pages/login'
import checkLogin from './utils/checkLogin'
import changeTheme from './utils/changeTheme'
import useStorage from './utils/useStorage'
import debounce from 'lodash/debounce'
import useLocale from '@/utils/useLocale'
import { AliveScope, KeepAlive } from 'react-activation'
import { getBalance, getDeviceId } from '@/service/common'
import { cache, domain } from '@fenix/sdk'
// import { localCache } from '@fenix/sdk/dist/utils/cache'
import ChatwootWidget from './components/Chatwoot'
import { useRequest } from 'ahooks'
// import { checkEndpoints } from '@fenix/sdk/dist/utils/domain'
import * as FenixSDK from '@fenix/sdk'

const store = createStore(rootReducer)

const { VITE_APP_ENV } = import.meta.env
// VITE_APP_ENV === 'production' && domain.checkEndpoints()

const languages = ['zh-CN', 'en-US', 'vi-VN', 'zh-TW']
function Index() {
  const t = useLocale()
  const [lang, setLang] = useStorage('lang')
  const defaultLang = languages.includes(lang)
    ? lang
    : languages.includes(navigator.language)
    ? navigator.language
    : 'zh-CN'
  const [theme, setTheme] = useStorage('arco-theme', 'light')
  const [visitedRoutes, setVisitedRoutes] = useState([])
  function getArcoLocale() {
    switch (lang) {
      case 'zh-CN':
        return zhCN
      case 'vi-VN':
        return viVN
      case 'en-US':
        return enUS
      case 'zh-TW':
        return zhTW
      default:
        return zhCN
    }
  }

  function fetchUserInfo() {
    /* store.dispatch({
      type: 'update-userInfo',
      payload: { userLoading: true },
    })
    axios.get('/api/user/userInfo').then((res) => {
      store.dispatch({
        type: 'update-userInfo',
        payload: { userInfo: res.data, userLoading: false },
      })
    }) */
  }

  function handleWindowError(event) {
    // 资源加载错误
    if (event.target.nodeName === 'LINK') {
      const url = new URL(window.location.href)
      const params = new URLSearchParams(url.search)

      if (params.has('reload')) {
        params.set('reload', new Date().getTime().toString())
      } else {
        params.append('reload', new Date().getTime().toString())
      }

      url.search = params.toString()
      window.location.href = url.toString()
    }
  }

  const getDeviceFingerPrint = async () => {
    if (cache.localCache.getCache('deviceId')) {
      return
    }
    const result = await window.nef.getToken()
    if (result.code === 200) {
      const res = await getDeviceId({ token: result.token })
      // console.log(`PC-${res.data.deviceId}`)
      cache.localCache.setCache('deviceId', `PC-${res.data.deviceId}`)
    }
    if (result.code === 201) {
      // 离线模式
      const res = await getDeviceId({ token: result.token })
      // console.log(`PC-${res.data.deviceId}`)
      cache.localCache.setCache('deviceId', `PC-${res.data.deviceId}`)
    }
  }

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-extra-semi
    ;(async function init() {
      await getDeviceFingerPrint()
    })()
  }, [])

  useEffect(() => {
    document.title = `${t['components.agentManagementBackground']}`
    if (checkLogin()) {
      fetchUserInfo()
    } else if (window.location.pathname.replace(/\//g, '') !== 'login') {
      window.location.pathname = '/login'
    }
    setLang(defaultLang)

    // 监听全局错误(100ms内只触发一次)
    const debouncedHandleWindowError = debounce(handleWindowError, 100)
    window.addEventListener('error', debouncedHandleWindowError, true)
  }, [defaultLang, setLang, t])

  useEffect(() => {
    changeTheme(theme)
  }, [theme])

  const { data: balance, refresh: refreshBalance } = useRequest(
    async () => {
      const { data } = await getBalance()
      return data?.balance
    },
    {
      manual: true,
    }
  )

  const contextValue = {
    lang,
    setLang,
    theme,
    setTheme,
    visitedRoutes,
    setVisitedRoutes,
    balance,
    refreshBalance,
  }

  return (
    <BrowserRouter>
      <ConfigProvider
        locale={getArcoLocale()}
        componentConfig={{
          Card: {
            bordered: false,
          },
          List: {
            bordered: false,
          },
          Table: {
            border: false,
          },
        }}
      >
        <Provider store={store}>
          <GlobalContext.Provider value={contextValue}>
            <AliveScope>
              <Switch>
                <Route path="/login" component={Login} />
                <Route path="/">
                  <KeepAlive>
                    <PageLayout />
                  </KeepAlive>
                </Route>
              </Switch>
            </AliveScope>
            <ChatwootWidget />
          </GlobalContext.Provider>
        </Provider>
      </ConfigProvider>
    </BrowserRouter>
  )
}

if (import.meta.env.VITE_APP_ENV === 'test') {
  import('@fenix/sdk').then((module) => {
    module?.debug?.addDebugButton()
  })
}

const container = document.getElementById('root')
const root = createRoot(container) // createRoot(container!) if you use TypeScript
root.render(<Index />)
