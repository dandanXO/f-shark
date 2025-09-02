import React, { useState } from 'react'
import {
  Card,
  Typography,
  Tabs,
  Table,
  Pagination,
  Button,
} from '@arco-design/web-react'
import styles from './index.module.less'

const { Title } = Typography
const TabPane = Tabs.TabPane

interface BroadcastData {
  memberAccount: string
  domainRemark: string
  registrationTime: string
}

interface RealTimeBroadcastPanelProps {
  data: {
    newMemberRegistration: BroadcastData[]
    memberRecharge: BroadcastData[]
    memberFirstDeposit: BroadcastData[]
  }
}

const RealTimeBroadcastPanel: React.FC<RealTimeBroadcastPanelProps> = ({
  data,
}) => {
  const [activeTab, setActiveTab] = useState('newMemberRegistration')
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 10

  const getTabTitle = (key: string) => {
    switch (key) {
      case 'newMemberRegistration':
        return '新会员注册'
      case 'memberRecharge':
        return '会员充值'
      case 'memberFirstDeposit':
        return '会员首存'
      default:
        return ''
    }
  }

  const getCurrentData = () => {
    switch (activeTab) {
      case 'newMemberRegistration':
        return data.newMemberRegistration
      case 'memberRecharge':
        return data.memberRecharge
      case 'memberFirstDeposit':
        return data.memberFirstDeposit
      default:
        return []
    }
  }

  const columns = [
    {
      title: '会员账号',
      dataIndex: 'memberAccount',
      key: 'memberAccount',
      width: 120,
    },
    {
      title: '注册域名备注',
      dataIndex: 'domainRemark',
      key: 'domainRemark',
      width: 150,
    },
    {
      title: '注册时间',
      dataIndex: 'registrationTime',
      key: 'registrationTime',
      width: 180,
    },
  ]

  const currentData = getCurrentData()
  const total = currentData.length
  const paginatedData = currentData.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  )

  return (
    <Card
      className={styles.realTimeBroadcastPanel}
      style={{ marginBottom: 20 }}
    >
      <div className={styles.panelHeader}>
        <Title level={4}>实时播报</Title>
        <Tabs
          activeTab={activeTab}
          onChange={setActiveTab}
          className={styles.tabSelector}
        >
          <TabPane key="newMemberRegistration" title="新会员注册" />
          <TabPane key="memberRecharge" title="会员充值" />
          <TabPane key="memberFirstDeposit" title="会员首存" />
        </Tabs>
      </div>

      <div className={styles.tableContainer}>
        <Table
          columns={columns}
          data={paginatedData}
          pagination={false}
          size="small"
          className={styles.broadcastTable}
        />

        <div className={styles.paginationContainer}>
          <Pagination
            current={currentPage}
            total={total}
            pageSize={pageSize}
            onChange={setCurrentPage}
            showTotal={(total, range) => `共${total}条`}
            showSizeChanger={false}
            size="small"
          />
          <span className={styles.pageSizeInfo}>10条/页</span>
        </div>
      </div>
    </Card>
  )
}

export default RealTimeBroadcastPanel
