import React, { useEffect, useState } from 'react'
import { Table } from '@arco-design/web-react'
import dayjs, { Dayjs } from 'dayjs'
import { DEFAULT_PAGE_SIZE } from '../constants'
import { withdrawalStatusOptions } from './constants'
import { getWithdrawalHistory } from './api'
import { amountFilter } from '@/utils/common'

type Props = { userId: number; defaultRange: [Dayjs, Dayjs] }

const WithdrawRecordsView: React.FC<Props> = ({ userId, defaultRange }) => {
  const [loading, setLoading] = useState(false)
  const [rows, setRows] = useState<any[]>([])
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
  const [total, setTotal] = useState(0)

  const load = async (p = page, ps = pageSize) => {
    setLoading(true)
    try {
      const [start, end] = defaultRange
      const res = await getWithdrawalHistory({
        current: p,
        size: ps,
        memberUserId: userId,
        statisticBegin: Number(dayjs(start).format('YYYYMMDD')),
        statisticEnd: Number(dayjs(end).format('YYYYMMDD')),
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
      title: '交易时间',
      dataIndex: 'createTime',
      render: (v: string) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      title: '金额',
      dataIndex: 'amount',
      render: (v: number) => amountFilter(v),
    },
    {
      title: '状态',
      dataIndex: 'status',
      render: (status: number) => {
        const label = withdrawalStatusOptions.find(
          (i) => i.value === status
        )?.label
        const color =
          status === 30 ? 'red' : status === 31 ? 'rgb(82, 196, 26)' : undefined
        return <span style={{ color }}>{label}</span>
      },
    },
  ]

  return (
    <Table
      rowKey={(r) => r.id ?? `${r.createTime}-${r.amount}`}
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

export default WithdrawRecordsView
