import React, {
  useMemo,
  useEffect,
  useContext,
  useState,
  useRef,
  ReactNode,
} from 'react'
import { Switch, Route, Redirect, useHistory } from 'react-router-dom'
import { Layout, Menu, Spin } from '@arco-design/web-react'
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
import Sider from '@arco-design/web-react/es/Layout/sider'
import {
  IconDashboard,
  IconMenuFold,
  IconMenuUnfold,
  IconTag,
} from '@arco-design/web-react/icon'
import EllipsisTooltip from './components/Ellipsis'
import useLocale from './utils/useLocale'

const Content = Layout.Content
const MenuItem = Menu.Item
const SubMenu = Menu.SubMenu

function getIconFromKey(key) {
  switch (key) {
    case 'dashboard':
      return <IconDashboard className={styles.icon} />
    case 'example':
      return <IconTag className={styles.icon} />
    default:
      return <div className={styles['icon-empty']} />
  }
}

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

  const [collapsed, setCollapsed] = useState<boolean>(false)
  const pathname = history.location.pathname
  const currentComponent = qs.parseUrl(pathname).url.slice(1)
  const paths = (currentComponent || defaultRoute)?.split('/')

  const defaultSelectedKeys = [currentComponent || defaultRoute]
  const defaultOpenKeys = paths?.slice(0, paths.length - 1)

  const showMenu = settings.menu && urlParams.menu !== false
  const menuWidth = collapsed ? 48 : settings.menuWidth
  const [selectedKeys, setSelectedKeys] =
    useState<string[]>(defaultSelectedKeys)
  const [openKeys, setOpenKeys] = useState<string[]>(defaultOpenKeys)
  const routeMap = useRef<Map<string, React.ReactNode[]>>(new Map())
  const menuMap = useRef<
    Map<string, { menuItem?: boolean; subMenu?: boolean }>
  >(new Map())

  const paddingLeft = showMenu ? { paddingLeft: menuWidth } : {}
  const paddingTop = showNavbar ? { paddingTop: navbarHeight } : {}
  const paddingStyle = { ...paddingLeft, ...paddingTop }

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
  // const paddingTop = showNavbar ? { paddingTop: navbarHeight } : {}
  // const paddingStyle = { ...paddingTop }

  function toggleCollapse() {
    setCollapsed((collapsed) => !collapsed)
  }

  function renderRoutes(locale) {
    routeMap.current.clear()
    return function travel(_routes: IRoute[], level, parentNode = []) {
      return _routes.map((route) => {
        const { breadcrumb = true, ignore } = route
        const iconDom = getIconFromKey(route.key)
        const titleDom = (
          <div style={{ display: 'flex' }}>
            {iconDom}{' '}
            {locale[route.name] ? (
              <EllipsisTooltip title={locale[route.name]} />
            ) : (
              <EllipsisTooltip title={route.name} />
            )}
          </div>
        )

        routeMap.current.set(
          `/${route.key}`,
          breadcrumb ? [...parentNode, route.name] : []
        )

        // const visibleChildren = (route.children || []).filter((child) => {
        //   const { ignore, breadcrumb = true } = child
        //   if (ignore || route.ignore) {
        //     routeMap.current.set(
        //       `/${child.key}`,
        //       breadcrumb ? [...parentNode, route.name, child.name] : []
        //     )
        //   }

        //   return !ignore
        // })

        // if (ignore) {
        //   return ''
        // }
        // if (visibleChildren.length) {
        //   menuMap.current.set(route.key, { subMenu: true })
        //   return (
        //     <SubMenu key={route.key} title={titleDom}>
        //       {travel(visibleChildren, level + 1, [...parentNode, route.name])}
        //     </SubMenu>
        //   )
        // }
        menuMap.current.set(route.key, { menuItem: true })
        return <MenuItem key={route.key}>{titleDom}</MenuItem>
      })
    }
  }

  function updateMenuStatus() {
    const pathKeys = pathname.split('/')
    const newSelectedKeys: string[] = []
    const newOpenKeys: string[] = [...openKeys]
    while (pathKeys.length > 0) {
      const currentRouteKey = pathKeys.join('/')
      const menuKey = currentRouteKey.replace(/^\//, '')
      const menuType = menuMap.current.get(menuKey)
      if (menuType && menuType.menuItem) {
        newSelectedKeys.push(menuKey)
      }
      if (menuType && menuType.subMenu && !openKeys.includes(menuKey)) {
        newOpenKeys.push(menuKey)
      }
      pathKeys.pop()
    }
    setSelectedKeys(newSelectedKeys)
    setOpenKeys(newOpenKeys)
  }
  // 更新页签
  function updateTags(routeConfig: ReactNode[]) {
    const selectedRouteIndex = visitedRoutes.findIndex(
      (i) => i.title === routeConfig[1]
    )
    // 已缓存的路由
    if (selectedRouteIndex !== -1) {
      // 设置active
      const newVisitedRoutes = visitedRoutes.map((route, index) => {
        route.active = false
        if (selectedRouteIndex === index) {
          route.active = true
        }
        return route
      })
      setVisitedRoutes(newVisitedRoutes)
      return
    }
    // flattenRoutes.forEach((route) => {
    //   route.name
    // })
    const matchedRoute = flattenRoutes.find(
      (route) => `/${route.key}` === location.pathname
    )
    if (!matchedRoute) {
      return
    }
    const title = matchedRoute.name
    setVisitedRoutes([
      {
        title,
        path: location.pathname,
        active: true,
      },
      ...visitedRoutes.map((route) => {
        route.active = false
        return route
      }),
    ])
  }

  useEffect(() => {
    const routeConfig = routeMap.current.get(pathname)
    updateMenuStatus()
    // 第一次登录进入设置默认页签
    updateTags(routeConfig || ['menu.dashboard', 'menu.dashboard.workplace'])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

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
  return (
    <Layout className={styles.layout}>
      <div
        className={cs(styles['layout-navbar'], {
          [styles['layout-navbar-hidden']]: !showNavbar,
        })}
      >
        <Navbar show={showNavbar} onClickMenuItem={onClickMenuItem} />
      </div>
      {userLoading ? (
        <Spin className={styles['spin']} />
      ) : (
        <Layout>
          {showMenu && (
            <Sider
              className={styles['layout-sider']}
              width={menuWidth}
              collapsed={collapsed}
              onCollapse={setCollapsed}
              trigger={null}
              collapsible
              breakpoint="xl"
              style={paddingTop}
            >
              <div className={styles['menu-wrapper']}>
                <Menu
                  collapse={collapsed}
                  onClickMenuItem={onClickMenuItem}
                  selectedKeys={selectedKeys}
                  openKeys={openKeys}
                  onClickSubMenu={(_, openKeys) => {
                    setOpenKeys(openKeys)
                  }}
                >
                  {renderRoutes(locale)(routes, 1)}
                </Menu>
              </div>
              <div className={styles['collapse-btn']} onClick={toggleCollapse}>
                {collapsed ? <IconMenuUnfold /> : <IconMenuFold />}
              </div>
            </Sider>
          )}
          <Layout className={styles['layout-content']} style={paddingStyle}>
            <div className={styles['layout-content-wrapper']}>
              <Content>
                <Switch>
                  {/* {flattenRoutes.map((route, index) => {
                    return (
                      <Route
                        key={index}
                        path={`/${route.key}`}
                        component={route.component}
                      />
                    )
                  })} */}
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
