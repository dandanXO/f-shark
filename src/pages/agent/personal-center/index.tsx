import { useEffect } from 'react'

// ui components
import { Card, Tabs } from '@arco-design/web-react'
// constants
import { MaintainTags } from './constants'
// t
import useLocale from '@/utils/useLocale'
import locale from './locale'
import { useDispatch, useSelector } from 'react-redux'
import { GlobalState } from '@/store'
import { useLocation, useHistory } from 'react-router-dom'
import qs from 'query-string'
// tab
const TabPane = Tabs.TabPane

function MaitainPage() {
  // t
  const t = useLocale(locale)
  const location = useLocation()
  const history = useHistory()

  // 获取store数据
  const initTab = useSelector((state: GlobalState) => state.initTab)

  const urlTab = qs.parse(location.search).tab as string
  const currentTab = urlTab || initTab

  // dispatch
  const dispatch = useDispatch()

  // 初始化时如果URL有tab参数，更新store
  useEffect(() => {
    if (urlTab && urlTab !== initTab) {
      dispatch({
        type: 'update-personal-center-tab',
        payload: {
          initTab: urlTab,
        },
      })
    }
  }, [urlTab, initTab, dispatch])

  // 点击tab操作
  const onClickTab = (key) => {
    // 更新URL参数
    const newSearch = qs.stringify({ tab: key })
    history.push(`${location.pathname}?${newSearch}`)
    dispatch({
      type: 'update-personal-center-tab',
      payload: {
        initTab: key,
      },
    })
  }
  return (
    <Card>
      <Tabs activeTab={currentTab} lazyload={true} onClickTab={onClickTab}>
        {MaintainTags(t).map((tab) => {
          return (
            <TabPane destroyOnHide key={tab.key} title={tab.title}>
              {tab.content}
            </TabPane>
          )
        })}
      </Tabs>
    </Card>
  )
}

export default MaitainPage
