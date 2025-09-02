import React, { useEffect, useState } from 'react'
import {
  Button,
  DatePicker,
  Form,
  Space,
  Table,
  Typography,
} from '@arco-design/web-react'
import { useParams } from 'react-router-dom'
import {
  DEFAULT_PAGE_SIZE,
  GameOrderRow,
  defaultRangePickerValue,
} from '../constants'
import { fetchGameOrders } from '../api/fetchers'
import { getBetSingleList } from '@/pages/agent/members/member-detail/betting-detail/api/'
import dayjs from '@/utils/timeZone'
import { setTimeDisplay } from '@/utils/setTimeDisplay'

const { RangePicker } = DatePicker
const { Text } = Typography

const GameOrdersPage: React.FC = () => {
  const {
    memberId = '',
    gameId = '',
    userName = '',
  } = useParams<{
    memberId: string
    gameId: string
    userName: string
  }>()
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [rows, setRows] = useState<GameOrderRow[]>([])
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)

  const load = async (p = page) => {
    setLoading(true)
    const v = form.getFieldsValue()
    const res = await getBetSingleList({
      gameId: gameId,
      memberUserId: memberId,
      statisticBegin: Number(
        dayjs(defaultRangePickerValue[0]).format('YYYYMMDD')
      ),
      statisticEnd: Number(
        dayjs(defaultRangePickerValue[1]).format('YYYYMMDD')
      ),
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
        return setTimeDisplay(timeStamp)
      },
    },
    { title: '投注單號', dataIndex: 'transactionId' },
    { title: '遊戲類型', dataIndex: 'gameType' },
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
        <Text type="secondary">（示意）Adam123</Text>
      </div>

      <Form form={form} layout="inline" style={{ marginBottom: 12 }}>
        <Form.Item label="投注時間" field="range">
          <RangePicker style={{ width: 260 }} />
        </Form.Item>
        <Form.Item>
          <Space>
            <Button
              type="primary"
              onClick={() => {
                setPage(1)
                load(1)
              }}
            >
              查詢
            </Button>
            <Button
              onClick={() => {
                form.resetFields()
                setPage(1)
                load(1)
              }}
            >
              重置
            </Button>
          </Space>
        </Form.Item>
      </Form>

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
