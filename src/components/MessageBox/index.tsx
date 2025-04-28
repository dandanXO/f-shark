import React from 'react'
import { Trigger, Badge } from '@arco-design/web-react'
import AgentMessage from './agent-message'
import { useRequest } from 'ahooks'
import { getHasBeenReadCount } from './api'
function MessageBox({ children }) {
  // 获取未读消息数量
  const { data, refresh } = useRequest(async () => {
    return await getHasBeenReadCount({ messageType: 1 })
  })

  return (
    <Trigger
      trigger="click"
      popup={() => <AgentMessage parentRefreshs={refresh} />}
      position="br"
      unmountOnExit={false}
      popupAlign={{ bottom: 4 }}
    >
      <Badge count={data?.data}>{children}</Badge>
    </Trigger>
  )
}

export default MessageBox
