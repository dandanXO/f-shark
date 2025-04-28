import { useMemo } from 'react'
import { Table, Card, Typography } from '@arco-design/web-react'
import locale from './locale'
import useLocale from '@/utils/useLocale'
import { getAgentRechargHistory } from './api'
import { usePagination } from 'ahooks'
import { getAgentRechargHistoryColumns } from './constants'

const { Title } = Typography

type Props = {
  memberUserId: number
  statisticBegin: number
  statisticEnd: number
}
function TopUpRecord({ memberUserId, statisticBegin, statisticEnd }: Props) {
  const t = useLocale(locale)
  const columns = useMemo(() => getAgentRechargHistoryColumns(t), [t])
  const { data, loading, pagination } = usePagination(
    async ({ current, pageSize }) => {
      const res = await getAgentRechargHistory({
        current,
        size: pageSize,
        memberUserId,
        statisticBegin,
        statisticEnd,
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
      refreshDeps: [memberUserId, statisticBegin, statisticEnd],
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

export default TopUpRecord
