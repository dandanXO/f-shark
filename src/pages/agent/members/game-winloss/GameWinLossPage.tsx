import React, { useEffect, useState } from 'react'
import {
  Button,
  DatePicker,
  Form,
  Space,
  Table,
  Typography,
} from '@arco-design/web-react'
import { useHistory, useParams, useLocation } from 'react-router-dom'
import { GameSummaryRow } from '../constants'
import { getBetHistory } from '@/pages/agent/members/member-detail/betting-detail/api/'
import dayjs, { Dayjs } from '@/utils/timeZone'

const { RangePicker } = DatePicker
const { Text } = Typography

const GameWinLossPage: React.FC = () => {
  const history = useHistory()
  const { memberId = '' } = useParams<{ memberId: string }>()
  const location = useLocation()
  const searchParams = new URLSearchParams(location.search)
  const userName = searchParams.get('userName') || ''

  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [rows, setRows] = useState<GameSummaryRow[]>([])
  const [activeKey, setActiveKey] = useState<string | null>(null) // 今日/昨日/本月/上月 高亮

  // ---- 快捷日期區間 ----
  const ranges: Record<string, [Dayjs, Dayjs]> = {
    today: [dayjs().startOf('day'), dayjs().endOf('day')],
    yesterday: [
      dayjs().subtract(1, 'day').startOf('day'),
      dayjs().subtract(1, 'day').endOf('day'),
    ],
    thisMonth: [dayjs().startOf('month'), dayjs().endOf('month')],
    lastMonth: [
      dayjs().subtract(1, 'month').startOf('month'),
      dayjs().subtract(1, 'month').endOf('month'),
    ],
  }

  const toYmd = (d: any) => Number(dayjs(d).format('YYYYMMDD'))

  const syncActiveKeyByRange = (range?: [Dayjs, Dayjs] | null) => {
    if (!range || !range[0] || !range[1]) {
      setActiveKey(null)
      return
    }
    const [start, end] = range
    let matched: string | null = null
    for (const key in ranges) {
      const [rStart, rEnd] = ranges[key]
      if (start.isSame(rStart, 'day') && end.isSame(rEnd, 'day')) {
        matched = key
        break
      }
    }
    setActiveKey(matched)
  }

  const load = async () => {
    setLoading(true)
    const v = form.getFieldsValue()
    const range = v.range as [any, any] | undefined
    let [start, end] = range || []

    // 沒選時間 → 預設近 90 天
    if (!start || !end) {
      start = dayjs().subtract(89, 'day').startOf('day')
      end = dayjs().endOf('day')
      form.setFieldsValue({ range: [start, end] }) // 同步到表單
    }

    try {
      const res = await getBetHistory({
        memberUserId: memberId,
        statisticBegin: toYmd(start),
        statisticEnd: toYmd(end),
        current: 1,
        size: 50,
      })
      setRows(res.data ?? [])

      // 更新快捷鍵高亮
      syncActiveKeyByRange([start, end])
    } finally {
      setLoading(false)
    }
  }

  // 進頁：預設今日
  useEffect(() => {
    const today = ranges.today
    form.setFieldsValue({ range: today })
    setActiveKey('today')
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [memberId])

  const setRangeAndSearch = (key: keyof typeof ranges) => {
    const range = ranges[key]
    form.setFieldsValue({ range })
    setActiveKey(key)
    load()
  }

  const onRangeChange = (val: [Dayjs, Dayjs] | null) => {
    syncActiveKeyByRange(val || null)
    // 選到就查；清空也會觸發 load 進行清空
    load()
  }

  const columns = [
    {
      title: '遊戲名稱',
      dataIndex: 'gameName',
      render: (_: any, r: GameSummaryRow) => (
        <a
          style={{ cursor: 'pointer', color: '#165dff' }}
          onClick={() => {
            // 取目前表單的 range；若沒選，補近 90 天
            const v = form.getFieldsValue()
            let [start, end] = (v.range || []) as any[]

            if (!start || !end) {
              start = dayjs().subtract(89, 'day').startOf('day')
              end = dayjs().endOf('day')
            }

            // 用毫秒時間戳帶過去（更通用）
            const startTs = dayjs(start).startOf('day').valueOf()
            const endTs = dayjs(end).endOf('day').valueOf()

            const qs = new URLSearchParams({
              userName, // 你原本也會帶
              startTs: String(startTs),
              endTs: String(endTs),
            })

            history.push(
              `/agent/members/${memberId}/games/${
                r.gameId
              }/orders?${qs.toString()}`
            )
          }}
        >
          {r.gameName}
        </a>
      ),
    },
    { title: '投注金額', dataIndex: 'validBetAmount' },
    { title: '派彩金額', dataIndex: 'settlementAmount' },
    {
      title: '輸贏',
      dataIndex: 'profit',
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

      <Form form={form} layout="inline" style={{ marginBottom: 12 }}>
        <Form.Item label="投注時間" field="range">
          <RangePicker
            allowClear
            style={{ width: 260 }}
            onChange={(val) => {
              syncActiveKeyByRange(val || null)
            }}
          />
        </Form.Item>
        <Form.Item>
          <Space>
            <Button type="primary" onClick={() => load()}>
              查詢
            </Button>
            <Button
              type={activeKey === 'today' ? 'primary' : 'default'}
              onClick={() => setRangeAndSearch('today')}
            >
              今日
            </Button>
            <Button
              type={activeKey === 'yesterday' ? 'primary' : 'default'}
              onClick={() => setRangeAndSearch('yesterday')}
            >
              昨日
            </Button>
            <Button
              type={activeKey === 'thisMonth' ? 'primary' : 'default'}
              onClick={() => setRangeAndSearch('thisMonth')}
            >
              本月
            </Button>
            <Button
              type={activeKey === 'lastMonth' ? 'primary' : 'default'}
              onClick={() => setRangeAndSearch('lastMonth')}
            >
              上月
            </Button>
          </Space>
        </Form.Item>
      </Form>

      <Table
        rowKey="gameId"
        loading={loading}
        columns={columns as any}
        data={rows}
        pagination={false}
        summary={() => {
          const sumBet = rows.reduce((s, r) => s + (r.validBetAmount || 0), 0)
          const sumSettle = rows.reduce(
            (s, r) => s + (r.settlementAmount || 0),
            0
          )
          const sumWL = rows.reduce((s, r) => s + (r.profit || 0), 0)
          return (
            <Table.Summary>
              <Table.Summary.Row>
                <Table.Summary.Cell index={0}>匯總</Table.Summary.Cell>
                <Table.Summary.Cell index={1}>{sumBet}</Table.Summary.Cell>
                <Table.Summary.Cell index={2}>{sumSettle}</Table.Summary.Cell>
                <Table.Summary.Cell index={3}>
                  <Text
                    style={{
                      color:
                        sumWL < 0 ? '#0a0' : sumWL > 0 ? '#a00' : 'inherit',
                    }}
                  >
                    {sumWL}
                  </Text>
                </Table.Summary.Cell>
              </Table.Summary.Row>
            </Table.Summary>
          )
        }}
      />
    </>
  )
}

export default GameWinLossPage
