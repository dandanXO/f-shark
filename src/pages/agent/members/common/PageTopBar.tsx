import React from 'react'
import { Button, Space } from '@arco-design/web-react'
import { IconLeft } from '@arco-design/web-react/icon'
import { useHistory, useLocation, useParams } from 'react-router-dom'
import Breadcrumbs from './Breadcrumbs'

const PageTopBar: React.FC = () => {
  const history = useHistory()
  const { pathname } = useLocation()
  const { memberId } = useParams<{ memberId?: string }>()

  const isRoot = pathname === '/agent/members'

  return (
    <div style={{ padding: 16 }}>
      <Space align="center" size={12}>
        {!isRoot && (
          <Button
            type="text"
            icon={<IconLeft />}
            onClick={() => history.goBack()}
          >
            返回
          </Button>
        )}
        <Breadcrumbs />
      </Space>
    </div>
  )
}

export default PageTopBar
