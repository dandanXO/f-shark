// ui components
import { Card, Tabs } from '@arco-design/web-react'
// constants
import { MaintainTags } from './constants'
// t
import useLocale from '@/utils/useLocale'
import locale from './locale'
// tab
const TabPane = Tabs.TabPane

function MaitainPage() {
  // t
  const t = useLocale(locale)

  return (
    <Card>
      <Tabs defaultActiveTab="fundDetails" lazyload={true}>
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
