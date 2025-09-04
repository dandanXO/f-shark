import React, { useEffect, useMemo, useState } from 'react'
import { Form, Table, Typography } from '@arco-design/web-react'
import { useParams, useLocation } from 'react-router-dom'
import { DEFAULT_PAGE_SIZE, GameOrderRow, gameTypeOptions } from '../constants'
import { getBetSingleList } from '@/pages/agent/members/member-detail/betting-detail/api/'
import dayjs from 'dayjs'
import { amountFilter } from '@/utils/common'

const { Text } = Typography

const GameOrdersPage: React.FC = () => {
  const { memberId = '', gameId = '' } = useParams<{
    memberId: string
    gameId: string
  }>()
  const location = useLocation()
  const searchParams = new URLSearchParams(location.search)
  const userName = searchParams.get('userName') || ''
  const startTsQ = searchParams.get('startTs')
  const endTsQ = searchParams.get('endTs')

  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [rows, setRows] = useState<GameOrderRow[]>([])
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
  const [total, setTotal] = useState(0)
  const { startTs, endTs } = useMemo(() => {
    let start = startTsQ
      ? Number(startTsQ)
      : dayjs().subtract(89, 'day').startOf('day').valueOf()
    let end = endTsQ ? Number(endTsQ) : dayjs().endOf('day').valueOf()
    return { startTs: start, endTs: end }
  }, [startTsQ, endTsQ])

  const load = async (p = page, ps = pageSize) => {
    setLoading(true)
    try {
      const res = await getBetSingleList({
        gameId: Number(gameId),
        memberUserId: Number(memberId),
        statisticBegin: Number(dayjs(startTs).format('YYYYMMDD')),
        statisticEnd: Number(dayjs(endTs).format('YYYYMMDD')),
        current: p,
        size: ps,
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
  }, [memberId, gameId, startTs, endTs])

  const columns = [
    {
      title: '投注时间',
      dataIndex: 'transactionTime',
      render: (ts: number) => dayjs(ts).format('YYYY-MM-DD HH:mm:ss'),
    },
    { title: '投注单号', dataIndex: 'transactionId' },
    {
      title: '游戏类型',
      dataIndex: 'gameType',
      render: (gid: number) =>
        gameTypeOptions()?.find((it) => it.value === gid)?.label,
    },
    {
      title: '下注金额',
      dataIndex: 'betAmount',
      render: (v) => amountFilter(v),
    },
    {
      title: '派彩金额',
      dataIndex: 'settleAmount',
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

  return (
    <>
      <div style={{ marginBottom: 8 }}>
        <Text>会员账号：</Text>
        <Text type="secondary">{userName}</Text>
      </div>

      <div style={{ marginBottom: 12 }}>
        数据时间段：{dayjs(startTs).format('YYYY-MM-DD')} ~{' '}
        {dayjs(endTs + 1).format('YYYY-MM-DD')}
      </div>

      <Table
        rowKey="transactionId"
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
    </>
  )
}

export default GameOrdersPage
