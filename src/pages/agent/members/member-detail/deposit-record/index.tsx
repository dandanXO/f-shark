import { useMemo } from 'react'
import { Table, Card, Typography } from '@arco-design/web-react'
import locale from './locale'
import useLocale from '@/utils/useLocale'
import { getRechargHistory } from './api'
import { usePagination } from 'ahooks'
import { getRechargHistoryColumns } from './constants'
import { getPaymentList } from '@/service/common'
import { useRequest } from 'ahooks'
const { Title } = Typography

type Props = {
  memberUserId: number
  statisticBegin: number
  statisticEnd: number
}
function DepositRecord({ memberUserId, statisticBegin, statisticEnd }: Props) {
  const t = useLocale(locale)
  const { data: paymentType_options } = useRequest(async () => {
    const res = await getPaymentList({})
    return res.data?.map((item) => {
      return {
        label: item.paymentName,
        value: item.paymentId,
      }
    })
  })

  console.log(paymentType_options)

  const columns = useMemo(
    () => getRechargHistoryColumns(t, paymentType_options),
    [t, paymentType_options]
  )
  const { data, loading, pagination } = usePagination(
    async ({ current, pageSize }) => {
      const res = await getRechargHistory({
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

export default DepositRecord
