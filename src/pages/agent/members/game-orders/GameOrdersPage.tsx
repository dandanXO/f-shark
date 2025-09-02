import React, { useEffect, useState } from 'react'
import {
  Button,
  DatePicker,
  Form,
  Space,
  Table,
  Typography,
} from '@arco-design/web-react'
import { useParams, useLocation } from 'react-router-dom'
import {
  DEFAULT_PAGE_SIZE,
  GameOrderRow,
  defaultRangePickerValue,
} from '../constants'
import { getBetSingleList } from '@/pages/agent/members/member-detail/betting-detail/api/'
import dayjs from '@/utils/timeZone'
import { gameTypeOptions } from '../constants'

const { RangePicker } = DatePicker
const { Text } = Typography

const GameOrdersPage: React.FC = () => {
  const { memberId = '', gameId = '' } = useParams<{
    memberId: string
    gameId: string
  }>()

  const location = useLocation()
  const searchParams = new URLSearchParams(location.search)
  const userName = searchParams.get('userName') || ''
  const startTs = searchParams.get('startTs') || ''
  const endTs = searchParams.get('endTs') || ''

  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [rows, setRows] = useState<GameOrderRow[]>([])
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)

  const load = async (p = page) => {
    setLoading(true)
    const v = form.getFieldsValue()
    const res = await getBetSingleList({
      gameId: Number(gameId),
      memberUserId: Number(memberId),
      statisticBegin: Number(dayjs(+startTs).format('YYYYMMDD')),
      statisticEnd: Number(dayjs(+endTs).format('YYYYMMDD')),
      current: p,
      size: 10,
    })
    setRows(res.data.records)
    setTotal(res.data.total)
    setLoading(false)
  }

  useEffect(() => {
    setPage(1)
    load(1)
  }, [])

  const columns = [
    {
      title: '投注時間',
      dataIndex: 'transactionTime',
      render: (timeStamp) => {
        return dayjs(timeStamp).format('YYYY-MM-DD HH:mm:ss')
      },
    },
    { title: '投注單號', dataIndex: 'transactionId' },
    {
      title: '遊戲類型',
      dataIndex: 'gameType',
      render: (gameId) => {
        return gameTypeOptions()?.find((item) => item.value === gameId)?.label
      },
    },
    { title: '下注金額', dataIndex: 'betAmount' },
    { title: '派彩金額', dataIndex: 'settleAmount' },
    {
      title: '輸贏',
      dataIndex: 'settlementProfit',
      render: (v: number) => (
        <Text style={{ color: v < 0 ? '#0a0' : v > 0 ? '#a00' : 'inherit' }}>
          {v}
        </Text>
      ),
    },
  ]

  return (
    <>
      <div style={{ marginBottom: 8 }}>
        <Text>會員帳號：</Text>
        <Text type="secondary">{userName}</Text>
      </div>

      <div>
        數據時間段：{dayjs(Number(startTs)).format('YYYY-MM-DD HH:mm:ss')}~
        {dayjs(Number(endTs)).format('YYYY-MM-DD HH:mm:ss')}
      </div>

      <Table
        rowKey="orderNo"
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
    </>
  )
}

export default GameOrdersPage
