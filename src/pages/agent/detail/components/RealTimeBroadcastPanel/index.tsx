import React, { useState, useEffect } from 'react'
import { useRequest } from 'ahooks'
import {
  Card,
  Typography,
  Tabs,
  Table,
  Pagination,
  Button,
} from '@arco-design/web-react'
import styles from './index.module.less'
import { PanelTitle } from '../shared'
import {
  getRealtimeNewMember,
  getRealtimeRecharge,
  getRealtimeFirstRecharge,
} from '../../api'
import {
  RealtimeNewMemberRequest,
  RealtimeNewMemberResponse,
  RealtimeRechargeRequest,
} from '../../api/types'
import { amountFilter } from '@/utils/common'
import dayjs from 'dayjs'
import { render } from 'bizcharts/lib/g-components'
import { Records } from '@/service/types'

const { Title } = Typography
const TabPane = Tabs.TabPane

// 新会员注册数据类型
interface NewMemberData {
  id?: number
  promoteLink?: string
  promoteRemark?: string
  userName?: string
}

// 会员充值数据类型
interface RechargeData {
  amount: number
  createTime: number
  method: number
  orderId: string
  status: number
  userId: number
  userName: string
}

// 会员首存数据类型
interface FirstRechargeData {
  amount: number
  createTime: number
  method: number
  orderId: string
  status: number
  userId: number
  userName: string
}

interface RealTimeBroadcastPanelProps {
  // 保留原有的data prop以兼容现有代码
  data?: {
    newMemberRegistration: any[]
    memberRecharge: any[]
    memberFirstDeposit: any[]
  }
}

const RealTimeBroadcastPanel: React.FC<RealTimeBroadcastPanelProps> = ({
  data,
}) => {
  const [activeTab, setActiveTab] = useState('newMemberRegistration')
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 10

  // 新会员注册API调用
  const {
    data: newMemberData,
    loading: newMemberLoading,
    refresh: refreshNewMember,
  } = useRequest(
    async () => {
      if (activeTab !== 'newMemberRegistration') {
        return { records: [], total: 0 }
      }
      const request: RealtimeNewMemberRequest = {
        current: currentPage,
        size: pageSize,
      }
      const response = await getRealtimeNewMember(request)
      console.log('新会员注册数据：', response)
      return response.data
    },
    {
      refreshDeps: [currentPage, activeTab],
    }
  )

  // 会员充值API调用
  const {
    data: rechargeData,
    loading: rechargeLoading,
    refresh: refreshRecharge,
  } = useRequest(
    async () => {
      if (activeTab !== 'memberRecharge') {
        return { records: [], total: 0 }
      }
      const request: RealtimeRechargeRequest = {
        current: currentPage,
        size: pageSize,
      }
      const response = await getRealtimeRecharge(request)
      return response.data
    },
    {
      refreshDeps: [currentPage, activeTab],
    }
  )

  // 会员首存API调用
  const {
    data: firstRechargeData,
    loading: firstRechargeLoading,
    refresh: refreshFirstRecharge,
  } = useRequest(
    async () => {
      if (activeTab !== 'memberFirstDeposit') {
        return { records: [], total: 0 }
      }
      const request: RealtimeRechargeRequest = {
        current: currentPage,
        size: pageSize,
      }
      const response = await getRealtimeFirstRecharge(request)
      return response.data
    },
    {
      refreshDeps: [currentPage, activeTab],
    }
  )

  // 获取当前数据
  const getCurrentData = () => {
    switch (activeTab) {
      case 'newMemberRegistration':
        return newMemberData?.records || []
      case 'memberRecharge':
        return rechargeData?.records || []
      case 'memberFirstDeposit':
        return firstRechargeData?.records || []
      default:
        return []
    }
  }

  // 获取当前加载状态
  const getCurrentLoading = () => {
    switch (activeTab) {
      case 'newMemberRegistration':
        return newMemberLoading
      case 'memberRecharge':
        return rechargeLoading
      case 'memberFirstDeposit':
        return firstRechargeLoading
      default:
        return false
    }
  }

  // 获取总数
  const getTotal = () => {
    switch (activeTab) {
      case 'newMemberRegistration':
        return newMemberData?.total || 0
      case 'memberRecharge':
        return rechargeData?.total || 0
      case 'memberFirstDeposit':
        return firstRechargeData?.total || 0
      default:
        return 0
    }
  }

  // 动态列配置
  const getColumns = () => {
    const baseColumns = [
      {
        title: '会员账号',
        dataIndex: 'username',
        key: 'userame',
        width: 120,
      },
    ]

    switch (activeTab) {
      case 'newMemberRegistration':
        return [
          ...baseColumns,
          {
            title: '注册域名备注',
            dataIndex: 'promoteRemark',
            key: 'promoteRemark',
            width: 150,
            // render: (value: string, item) => {
            //   if (value && value.length > 0) {
            //     return value
            //   } else {
            //     return item.registerDeviceId
            //   }
            // },
          },
          {
            title: '注册时间',
            dataIndex: 'createTime',
            key: 'createTime',
            width: 180,
            render: (value: number) => {
              return dayjs(value).format('YYYY-MM-DD HH:mm:ss')
            },
          },
        ]
      case 'memberRecharge':
        return [
          ...baseColumns,
          {
            title: '充值金额',
            dataIndex: 'amount',
            key: 'amount',
            width: 120,
            render: (value: number) => {
              return amountFilter(value)
            },
          },
          {
            title: '充值时间',
            dataIndex: 'createTime',
            key: 'createTime',
            width: 180,
            render: (value: number) => {
              return dayjs(value).format('YYYY-MM-DD HH:mm:ss')
            },
          },
        ]
      case 'memberFirstDeposit':
        return [
          ...baseColumns,
          {
            title: '首存金额',
            dataIndex: 'amount',
            key: 'amount',
            width: 120,
            render: (value: number) => {
              return amountFilter(value)
            },
          },
          {
            title: '首存时间',
            dataIndex: 'createTime',
            key: 'createTime',
            width: 180,
            render: (value: number) => {
              return dayjs(value).format('YYYY-MM-DD HH:mm:ss')
            },
          },
        ]
      default:
        return baseColumns
    }
  }

  const currentData = getCurrentData()
  const total = getTotal()
  const loading = getCurrentLoading()
  const columns = getColumns()

  // 处理tab切换
  const handleTabChange = (key: string) => {
    setActiveTab(key)
    setCurrentPage(1) // 切换tab时重置页码
  }

  return (
    <Card
      className={styles.realTimeBroadcastPanel}
      style={{ marginBottom: 20 }}
    >
      <div className={styles.panelHeader}>
        <PanelTitle title="实时播报" />
        <Tabs
          activeTab={activeTab}
          onChange={handleTabChange}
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
          data={currentData}
          pagination={false}
          size="small"
          className={styles.broadcastTable}
          loading={loading}
        />

        <div className={styles.paginationContainer}>
          <Pagination
            current={currentPage}
            total={total}
            pageSize={pageSize}
            onChange={setCurrentPage}
            showTotal={(total, range) => `共${total}条`}
            sizeCanChange
            size="small"
          />
          {/* <span className={styles.pageSizeInfo}>10条/页</span> */}
        </div>
      </div>
    </Card>
  )
}

export default RealTimeBroadcastPanel
