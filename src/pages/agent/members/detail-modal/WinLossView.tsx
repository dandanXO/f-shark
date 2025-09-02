import React, { useEffect, useState } from 'react'
import { Table, Typography } from '@arco-design/web-react'
import dayjs, { Dayjs } from 'dayjs'
import { DEFAULT_PAGE_SIZE } from '../constants'
import { getOrders } from './api'
import { gameTypeOptions } from '../constants'

const { Text } = Typography

type Props = { userId: number; defaultRange: [Dayjs, Dayjs] }

const WinLossView: React.FC<Props> = ({ userId, defaultRange }) => {
  const [loading, setLoading] = useState(false)
  const [rows, setRows] = useState<any[]>([])
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)

  const load = async (p = page) => {
    setLoading(true)
    const [start, end] = defaultRange
    const res = await getOrders({
      current: p,
      size: DEFAULT_PAGE_SIZE,
      userId,
      startTime: start.valueOf(),
      endTime: end.valueOf(),
      searchTimeType: 1,
    })
    setRows(res?.data?.records ?? [])
    setTotal(res?.data?.total ?? 0)
    setLoading(false)
  }

  useEffect(() => {
    setPage(1)
    load(1) /* eslint-disable-line */
  }, [userId])

  const columns = [
    {
      title: '投注時間',
      dataIndex: 'transactionTime',
      render: (v: string) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      title: '遊戲類型',
      dataIndex: 'gameType',
      render: (gameId) => {
        return gameTypeOptions()?.find((item) => item.value === gameId)?.label
      },
    },
    { title: '投注金額', dataIndex: 'betAmount' },
    { title: '有效注金', dataIndex: 'validBetAmount' },
    {
      title: '輸贏',
      dataIndex: 'settlementProfit',
      render: (v: number) => (
        <Text style={{ color: v < 0 ? '#0a0' : v > 0 ? '#a00' : undefined }}>
          {v}
        </Text>
      ),
    },
  ]

  return (
    <Table
      rowKey={(r) => `${r.transactionTime}-${r.gameType}-${r.betAmount}`}
      loading={loading}
      columns={columns as any}
      data={rows}
      pagination={{
        current: page,
        pageSize: DEFAULT_PAGE_SIZE,
        total,
        onChange: (p) => {
          setPage(p)
          load(p)
        },
      }}
    />
  )
}
export default WinLossView
