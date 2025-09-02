import React, { useEffect, useState } from 'react'
import { Table } from '@arco-design/web-react'
import dayjs, { Dayjs } from 'dayjs'
import { DEFAULT_PAGE_SIZE } from '../constants'
import { getWithdrawalHistory } from './api'
import { amountFilter } from '@/utils/common'

type Props = { userId: number; defaultRange: [Dayjs, Dayjs] }

const WithdrawRecordsView: React.FC<Props> = ({ userId, defaultRange }) => {
  const [loading, setLoading] = useState(false)
  const [rows, setRows] = useState<any[]>([])
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)

  const load = async (p = page) => {
    setLoading(true)
    const [start, end] = defaultRange
    const res = await getWithdrawalHistory({
      current: p,
      size: DEFAULT_PAGE_SIZE,
      memberUserId: userId,
      statisticBegin: Number(start.format('YYYYMMDD')),
      statisticEnd: Number(end.format('YYYYMMDD')),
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
      title: '交易時間',
      dataIndex: 'createTime',
      render: (v: string) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      title: '金額',
      dataIndex: 'amount',
      render: (v: number) => amountFilter(v),
    },
    { title: '狀態', dataIndex: 'status' },
  ]

  return (
    <Table
      rowKey={(r) => r.id}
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
export default WithdrawRecordsView
