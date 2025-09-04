import React, { useEffect, useState } from 'react'
import { Table } from '@arco-design/web-react'
import dayjs, { Dayjs } from 'dayjs'
import { getBetHistory } from './api'

type Props = { userId: number; defaultRange: [Dayjs, Dayjs] }

const OrderCountView: React.FC<Props> = ({ userId, defaultRange }) => {
  const [loading, setLoading] = useState(false)
  const [rows, setRows] = useState<any[]>([])

  const load = async () => {
    setLoading(true)
    const [start, end] = defaultRange
    const res = await getBetHistory({
      current: 1,
      size: 9999,
      memberUserId: userId,
      statisticBegin: Number(dayjs(start).format('YYYYMMDD')),
      statisticEnd: Number(dayjs(end).format('YYYYMMDD')),
    })
    setRows(res?.data ?? [])
    setLoading(false)
  }

  useEffect(() => {
    load()
  }, [userId])

  const columns = [
    { title: '游戏名称', dataIndex: 'gameName' },
    { title: '下注单数', dataIndex: 'betCount' },
  ]

  return (
    <Table
      rowKey={(r) => r.gameName}
      loading={loading}
      columns={columns as any}
      data={rows}
      pagination={false}
    />
  )
}
export default OrderCountView
