// ui components
import { Card, Tabs } from '@arco-design/web-react'
// constants
import { MaintainTags } from './constants'
// t
import useLocale from '@/utils/useLocale'
import locale from './locale'
import { useDispatch, useSelector } from 'react-redux'
import { GlobalState } from '@/store'
// tab
const TabPane = Tabs.TabPane

function MaitainPage() {
  // t
  const t = useLocale(locale)
  // dispatch
  const dispatch = useDispatch()
  // 获取store数据
  const initTab = useSelector((state: GlobalState) => state.initTab)
  console.log('initTab', initTab)
  // 点击tab操作
  const onClickTab = (key) => {
    dispatch({
      type: 'update-personal-center-tab',
      payload: {
        initTab: key,
      },
    })
  }
  return (
    <Card>
      <Tabs activeTab={initTab} lazyload={true} onClickTab={onClickTab}>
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
