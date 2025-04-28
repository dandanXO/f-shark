import React, { useState, useMemo } from 'react'
import { Table, Card, Typography } from '@arco-design/web-react'
import locale from './locale'
import { Form, Grid } from '@arco-design/web-react'
import useLocale from '@/utils/useLocale'
// import { getAgentRechargHistoryColumns } from './constants'

import { getAgentFeeHistory } from './api'
import { usePagination } from 'ahooks'
import { IGetAgentFeeRequest } from './api/types'
import { getAgentRechargHistoryColumns } from './constants'

enum RecentDayEnum {
  'yesterday',
  'today',
  '3days',
  '7days',
  '30days',
}
type RecentDay = keyof typeof RecentDayEnum

const { Row, Col } = Grid
const { useForm } = Form

export type AgentRechargHistorySearchProps = Omit<
  IGetAgentFeeRequest,
  'size' | 'current' | 'userId'
>

const { Title } = Typography

type Props = {
  memberUserId: number
  statisticBegin: number
  statisticEnd: number
}
function AgentRechargHistoryTable({
  memberUserId,
  statisticBegin,
  statisticEnd,
}: Props) {
  const t = useLocale(locale)
  const columns = useMemo(() => getAgentRechargHistoryColumns(t), [t])

  const [searchParams] = useState<AgentRechargHistorySearchProps>()

  const { data, loading, pagination } = usePagination(
    async ({ current, pageSize }) => {
      const res = await getAgentFeeHistory({
        memberUserId,
        subTypes: [4002],
      })
      return {
        total: res.data.total,
        list: res.data.records,
      }
    },
    {
      defaultPageSize: 10,
      defaultCurrent: 1,
      loadingDelay: 100,
      refreshDeps: [searchParams],
    }
  )

  return (
    <Card>
      <Title heading={6}>{t['menu.list.searchTable']}</Title>
      <Table
        border
        borderCell
        rowKey="id"
        loading={loading}
        pagination={{
          ...pagination,
          sizeCanChange: true,
          showTotal: true,
          pageSizeChangeResetCurrent: true,
          showJumper: true,
        }}
        columns={columns}
        data={data && data.list}
      />
    </Card>
  )
}

export default AgentRechargHistoryTable
