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
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
  const [total, setTotal] = useState(0)

  const load = async (p = page, ps = pageSize) => {
    setLoading(true)
    try {
      const [start, end] = defaultRange
      const res = await getOrders({
        current: p,
        size: ps,
        userId,
        startTime: start.valueOf(),
        endTime: end.valueOf(),
        searchTimeType: 1,
      })
      setRows(res?.data?.records ?? [])
      setTotal(res?.data?.total ?? 0)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    setPage(1)
    load(1, pageSize)
  }, [userId, defaultRange])

  const columns = [
    {
      title: '投注时间',
      dataIndex: 'transactionTime',
      render: (v: string) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      title: '游戏类型',
      dataIndex: 'gameType',
      render: (gameId: any) =>
        gameTypeOptions()?.find((item: any) => item.value === gameId)?.label,
    },
    { title: '投注金额', dataIndex: 'betAmount' },
    { title: '有效注金', dataIndex: 'validBetAmount' },
    {
      title: '输赢',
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
      rowKey={(r) =>
        r.id ?? `${r.transactionTime}-${r.gameType}-${r.betAmount}`
      }
      loading={loading}
      columns={columns as any}
      data={rows}
      pagination={{
        current: page,
        pageSize,
        total,
        showTotal: true,
        sizeCanChange: true,
        pageSizeChangeResetCurrent: true,
        showJumper: true,
        onChange: (nextPage, nextPageSize) => {
          const p = nextPage
          const ps = nextPageSize ?? pageSize
          setPage(p)
          setPageSize(ps)
          load(p, ps)
        },
      }}
    />
  )
}

export default WinLossView
