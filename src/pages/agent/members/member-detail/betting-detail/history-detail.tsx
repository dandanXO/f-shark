import React, { useMemo } from 'react'
import { usePagination } from 'ahooks'
import { PaginationProps, Drawer, Card, Table } from '@arco-design/web-react'
import { getBetSingleList } from './api'
import { historyDetailHeader } from './constants'
import useLocale from '@/utils/useLocale'
import locale from './locale'
const t = useLocale(locale)
export function HistoryDetail({
  visible,
  setVisible,
  betData,
}: {
  visible: boolean
  setVisible: React.Dispatch<React.SetStateAction<boolean>>
  betData?: any
}) {
  const { data, pagination, loading } = usePagination(
    async ({ current, pageSize }) => {
      const res = await getBetSingleList({
        current,
        size: pageSize,
        memberUserId: betData?.memberUserId,
        gameId: betData?.gameId,
        statisticBegin: betData?.statisticBegin,
        statisticEnd: betData?.statisticEnd,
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
      refreshDeps: [betData],
    }
  )

  const pager = useMemo<PaginationProps>(
    () => ({
      ...pagination,
      sizeCanChange: true,
      showTotal: true,
      pageSizeChangeResetCurrent: true,
      showJumper: true,
    }),
    [pagination]
  )

  const afterClose = () => {
    setVisible(false)
  }

  const columns = useMemo(() => historyDetailHeader(t), [t])

  return (
    <Drawer
      width={1500}
      title={betData.gameName}
      footer={null}
      visible={visible}
      onCancel={() => setVisible(false)}
      afterClose={afterClose}
    >
      <Card>
        {t['betSingleList.columns.dataStatisticsTime']}：
        {`${betData.statisticBegin} ~ ${betData.statisticEnd}`}
      </Card>
      <Table
        style={{ width: '100%' }}
        loading={loading}
        pagination={pager}
        columns={columns}
        data={data?.list}
        border
        borderCell
      ></Table>
    </Drawer>
  )
}
