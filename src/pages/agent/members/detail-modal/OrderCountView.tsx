import React, { useEffect, useState } from 'react'
import { Table } from '@arco-design/web-react'
import { Dayjs } from 'dayjs'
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
      statisticBegin: Number(start.format('YYYYMMDD')),
      statisticEnd: Number(end.format('YYYYMMDD')),
    })
    setRows(res?.data ?? [])
    setLoading(false)
  }

  useEffect(() => {
    load() /* eslint-disable-line */
  }, [userId])

  const columns = [
    { title: '遊戲名稱', dataIndex: 'gameName' },
    { title: '下注單數', dataIndex: 'betCount' },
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
