import { useState, useMemo } from 'react'
import { Table, Card, Typography } from '@arco-design/web-react'
import locale from './locale'
import useLocale from '@/utils/useLocale'
import { getBetHistory } from './api'
import { usePagination } from 'ahooks'
import { getBetHistoryColumns } from './constants'
import { HistoryDetail } from './history-detail'

const { Title } = Typography

type Props = {
  memberUserId: number
  statisticBegin: number
  statisticEnd: number
}
function BettingDetail({ memberUserId, statisticBegin, statisticEnd }: Props) {
  const t = useLocale(locale)
  const [visible, setVisible] = useState(false)
  const [betData, setbetData] = useState()
  const tableCallback = async (record, type) => {
    if (type === 'detail') {
      record['statisticBegin'] = statisticBegin
      record['statisticEnd'] = statisticEnd
      record['memberUserId'] = memberUserId
      setVisible(true)
      setbetData(record)
    }
  }
  const columns = useMemo(
    () => getBetHistoryColumns(t, tableCallback),
    [t, tableCallback]
  )
  const { data, loading, pagination } = usePagination(
    // #igored
    async ({ current, pageSize }) => {
      const res = await getBetHistory({
        current,
        size: pageSize,
        memberUserId,
        statisticBegin,
        statisticEnd,
      })
      return {
        total: res.data?.length,
        list: res.data,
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
    <>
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
      {betData && (
        <HistoryDetail
          visible={visible}
          setVisible={setVisible}
          betData={betData}
        ></HistoryDetail>
      )}
    </>
  )
}

export default BettingDetail
