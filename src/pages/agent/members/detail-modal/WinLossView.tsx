import React, { useEffect, useState } from 'react'
import { Table, Typography } from '@arco-design/web-react'
import dayjs, { Dayjs } from 'dayjs'
import { DEFAULT_PAGE_SIZE } from '../constants'
import { getOrders } from './api'
import { gameTypeOptions } from '../constants'
import { amountFilter } from '@/utils/common'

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
        startTime: dayjs(start).startOf('d').valueOf(),
        endTime: dayjs(end).endOf('d').valueOf(),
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
    {
      title: '投注金额',
      dataIndex: 'betAmount',
      render: (v) => amountFilter(v),
    },
    {
      title: '输赢',
      dataIndex: 'settlementProfit',
      render: (v: number) => {
        const profit = v * -1
        let color: string | undefined
        if (v == 0) return amountFilter(v)
        else if (profit < 0) color = 'rgb(82, 196, 26)'
        else if (profit > 0) color = 'red'
        return (
          <span style={{ color }}>
            {amountFilter(profit, { symbol: true })}
          </span>
        )
      },
    },
  ]

  const sumBetAmount = rows.reduce((s, r) => s + (r.betAmount || 0), 0)
  const sumProfit = rows.reduce((s, r) => s + (r.settlementProfit || 0), 0) * -1

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          gap: 130,
          padding: '8px 60px',
          background: '#f7f8fa',
          borderBottom: '0',
          borderRadius: '6px 6px 0 0',
          fontWeight: 600,
        }}
      >
        <span>共计：{sumBetAmount.toLocaleString()}</span>
        <span>
          共计：
          <Text
            style={{
              color:
                sumProfit < 0
                  ? 'rgb(82, 196, 26)'
                  : sumProfit > 0
                  ? 'red'
                  : undefined,
            }}
          >
            {amountFilter(sumProfit, { symbol: true }).toLocaleString()}
          </Text>
        </span>
      </div>
      <div
        style={{
          borderTop: 0,
          borderRadius: '0 0 6px 6px',
        }}
      >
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
          border={false}
        />
      </div>
    </div>
  )
}

export default WinLossView
