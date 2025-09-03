import React, { useEffect, useContext, useState, useMemo } from 'react'
import { Switch, Route, Redirect, useHistory } from 'react-router-dom'
import { Layout, Spin } from '@arco-design/web-react'
import cs from 'classnames'
import { useSelector } from 'react-redux'
import NProgress from 'nprogress'
import Navbar from './components/NavBar'
import Footer from './components/Footer'
import useRoute, { IRoute } from '@/routes'
import { isArray } from './utils/is'
import getUrlParams from './utils/getUrlParams'
import lazyload from './utils/lazyload'
import { GlobalState } from './store'
import styles from './style/layout.module.less'
import qs from 'query-string'

import { GlobalContext } from '@/context'
import useLocale from './utils/useLocale'

const Content = Layout.Content

function getFlattenRoutes(routes) {
  const mod = import.meta.glob('./pages/**/[a-z[]*.tsx')
  const res = []
  function travel(_routes) {
    _routes.forEach((route) => {
      if (route.key && !route.children) {
        route.component = lazyload(mod[`./pages/${route.key}/index.tsx`])
        res.push(route)
      } else if (isArray(route.children) && route.children.length) {
        travel(route.children)
      }
    })
  }
  travel(routes)
  return res
}

function PageLayout() {
  const locale = useLocale()

  const urlParams = getUrlParams()
  const history = useHistory()
  const { settings, userLoading, userInfo } = useSelector(
    (state: GlobalState) => state
  )

  const [routes, defaultRoute] = useRoute(userInfo?.permissions)
  const { visitedRoutes, setVisitedRoutes } = useContext(GlobalContext)
  const navbarHeight = 60
  const showNavbar = settings.navbar && urlParams.navbar !== false
  const showFooter = settings.footer && urlParams.footer !== false

  const pathname = history.location.pathname
  const currentComponent = qs.parseUrl(pathname).url.slice(1)

  const defaultSelectedKeys = [currentComponent || defaultRoute]
  const [selectedKeys, setSelectedKeys] =
    useState<string[]>(defaultSelectedKeys)
  const [openKeys, setOpenKeys] = useState<string[]>([])

  const paddingTop = showNavbar ? { paddingTop: navbarHeight } : {}
  const paddingStyle = { ...paddingTop }

  const flattenRoutes = useMemo(() => getFlattenRoutes(routes) || [], [routes])

  function onClickMenuItem(key) {
    console.log(key)
    const currentRoute = flattenRoutes.find((r) => r.key === key)
    const component = currentRoute.component
    const preload = component.preload()
    NProgress.start()
    preload.then(() => {
      history.push(currentRoute.path ? currentRoute.path : `/${key}`)
      NProgress.done()
    })
  }

  useEffect(() => {
    // 没有active路由的时候需要设置一个
    if (visitedRoutes.length && !visitedRoutes.find((i) => i.active)) {
      let newPath
      const newVisitedRoutes = visitedRoutes.map((i, index) => {
        if (index === visitedRoutes.length - 1) {
          i.active = true
          newPath = i.path
        }
        return i
      })
      setVisitedRoutes(newVisitedRoutes)
      history.replace(newPath)
    }
  }, [history, setVisitedRoutes, visitedRoutes])

  // 监听路由变化，更新选中的菜单项
  useEffect(() => {
    const currentPath = qs.parseUrl(pathname).url.slice(1)
    console.log('Layout pathname:', pathname)
    console.log('Layout currentPath:', currentPath)
    console.log('Layout defaultRoute:', defaultRoute)
    if (currentPath) {
      console.log('Setting selectedKeys to:', [currentPath])
      setSelectedKeys([currentPath])
    } else if (defaultRoute) {
      // 如果没有当前路径，使用默认路由
      console.log('Setting selectedKeys to defaultRoute:', [defaultRoute])
      setSelectedKeys([defaultRoute])
    }
  }, [pathname, defaultRoute])

  return (
    <Layout className={styles.layout}>
      <div
        className={cs(styles['layout-navbar'], {
          [styles['layout-navbar-hidden']]: !showNavbar,
        })}
      >
        <Navbar
          show={showNavbar}
          onClickMenuItem={onClickMenuItem}
          routes={routes}
          locale={locale}
          selectedKeys={selectedKeys}
          openKeys={openKeys}
          onOpenKeysChange={setOpenKeys}
        />
      </div>
      {userLoading ? (
        <Spin className={styles['spin']} />
      ) : (
        <Layout>
          <Layout className={styles['layout-content']} style={paddingStyle}>
            <div className={styles['layout-content-wrapper']}>
              <Content>
                <Switch>
                  <Route
                    path={`/agent/detail`}
                    component={lazyload(() => import('./pages/agent/detail'))}
                  ></Route>
                  <Route
                    path={`/agent/members`}
                    component={lazyload(() => import('./pages/agent/members'))}
                  ></Route>
                  <Route
                    path={`/agent/affiliate-data`}
                    component={lazyload(
                      () => import('./pages/agent/affiliate-data')
                    )}
                  ></Route>
                  <Route
                    path={`/agent/subordinate-list`}
                    component={lazyload(
                      () => import('./pages/agent/subordinate-list')
                    )}
                  ></Route>
                  <Route
                    path={`/agent/recharge-withdraw`}
                    component={lazyload(
                      () => import('./pages/agent/recharge-withdraw')
                    )}
                  ></Route>
                  <Route
                    path={`/agent/promotion-management`}
                    component={lazyload(
                      () => import('./pages/agent/promotion-management')
                    )}
                  ></Route>
                  <Route
                    path={`/agent/personal-center`}
                    component={lazyload(
                      () => import('./pages/agent/personal-center')
                    )}
                  ></Route>
                  <Route exact path="/">
                    <Redirect to={`/${defaultRoute}`} />
                  </Route>
                  <Route
                    path="*"
                    component={lazyload(() => import('./pages/exception/403'))}
                  />
                </Switch>
              </Content>
            </div>
            {showFooter && <Footer />}
          </Layout>
        </Layout>
      )}
    </Layout>
  )
}

export default PageLayout
