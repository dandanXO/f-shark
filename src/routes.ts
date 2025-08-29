import auth, { AuthParams } from '@/utils/authentication'
import { useEffect, useMemo, useState } from 'react'

export type IRoute = AuthParams & {
  name: string
  key: string
  // 当前页是否展示面包屑
  breadcrumb?: boolean
  children?: IRoute[]
  // 当前路由是否渲染菜单项，为 true 的话不会在菜单中显示，但可通过路由地址访问。
  ignore?: boolean
  title?: string
}

export const routes: IRoute[] = [
  // {
  //   name: 'menu.agent',
  //   key: 'agent',
  //   title: '代理',
  //   children: [
  {
    name: 'menu.agent.detail',
    key: 'agent/detail',
    title: '首页',
  },
  {
    name: 'menu.agent.members',
    key: 'agent/members',
    title: '会员管理',
  },
  {
    name: 'menu.agent.affiliateData',
    key: 'agent/affiliate-data',
    title: '代理数据',
  },
  {
    name: 'menu.agent.subordinateList',
    key: 'agent/subordinate-list',
    title: '下级代理列表',
  },
  {
    name: 'menu.agent.rechargeWithdraw',
    key: 'agent/recharge-withdraw',
    title: '存提款',
  },
  // {
  //   name: 'menu.agent.link-manage',
  //   key: 'agent/promotion-management',
  //   title: '推广管理',
  // },
  //   ],
  // },
]

export const getName = (path: string, routes) => {
  return routes.find((item) => {
    const itemPath = `/${item.key}`
    if (path === itemPath) {
      return item.name
    } else if (item.children) {
      return getName(path, item.children)
    }
  })
}

export const generatePermission = (role: string) => {
  const actions = role === 'admin' ? ['*'] : ['read']
  const result = {}
  routes.forEach((item) => {
    if (item.children) {
      item.children.forEach((child) => {
        result[child.name] = actions
      })
    }
  })
  return result
}

const useRoute = (userPermission): [IRoute[], string] => {
  const userPermissionMemo = useMemo(() => {
    return userPermission
  }, [userPermission])

  const [permissionRoute, setPermissionRoute] = useState(routes)

  useEffect(() => {
    const filterRoute = (routes: IRoute[], arr = []): IRoute[] => {
      if (!routes.length) {
        return []
      }
      for (const route of routes) {
        const { requiredPermissions, oneOfPerm } = route
        let visible = true
        if (requiredPermissions) {
          visible = auth({ requiredPermissions, oneOfPerm }, userPermissionMemo)
        }

        if (!visible) {
          continue
        }
        if (route.children && route.children.length) {
          const newRoute = { ...route, children: [] }
          filterRoute(route.children, newRoute.children)
          if (newRoute.children.length) {
            arr.push(newRoute)
          }
        } else {
          arr.push({ ...route })
        }
      }

      return arr
    }
    const newRoutes = filterRoute(routes)
    setPermissionRoute(newRoutes)
  }, [userPermissionMemo])

  const defaultRoute = useMemo(() => {
    const first = permissionRoute[0]
    if (first) {
      const firstRoute = first?.children?.[0]?.key || first.key
      return firstRoute
    }
    return ''
  }, [permissionRoute])

  return [permissionRoute, defaultRoute]
}

export default useRoute
