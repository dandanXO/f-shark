import React, { useEffect, useState } from 'react'
import { Table, Tag } from '@arco-design/web-react'
import dayjs, { Dayjs } from 'dayjs'
import { DEFAULT_PAGE_SIZE } from '../constants'
import { getAgentRechargHistory } from './api'
import { amountFilter } from '@/utils/common'

type Props = { userId: number; defaultRange: [Dayjs, Dayjs] }

const ProxyRecordsView: React.FC<Props> = ({ userId, defaultRange }) => {
  const [loading, setLoading] = useState(false)
  const [rows, setRows] = useState<any[]>([])
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
  const [total, setTotal] = useState(0)

  const load = async (p = page, ps = pageSize) => {
    setLoading(true)
    try {
      const [start, end] = defaultRange
      const res = await getAgentRechargHistory({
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
      title: '操作时间',
      dataIndex: 'createTime',
      render: (v: string) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      title: '代充金额',
      dataIndex: 'amount',
      render: (v: number) => amountFilter(v),
    },
    { title: '账变单号', dataIndex: 'number' },
    { title: '备注', dataIndex: 'remark' },
    {
      title: '状态',
      dataIndex: 'status',
      render: () => <Tag color="rgb(82, 196, 26)">成功</Tag>,
    },
  ]

  return (
    <Table
      rowKey={(r) => r.number ?? `${r.createTime}-${r.amount}`}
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

export default ProxyRecordsView
