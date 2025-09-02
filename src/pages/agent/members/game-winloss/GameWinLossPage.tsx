import React, { useEffect, useState } from 'react'
import {
  Button,
  DatePicker,
  Form,
  Space,
  Table,
  Typography,
} from '@arco-design/web-react'
import { useHistory, useParams } from 'react-router-dom'
import { fetchGameSummary } from '../api/fetchers'
import { GameSummaryRow, defaultRangePickerValue } from '../constants'
import { getBetHistory } from '@/pages/agent/members/member-detail/betting-detail/api/'
import dayjs from '@/utils/timeZone'

const { RangePicker } = DatePicker
const { Text } = Typography

const GameWinLossPage: React.FC = () => {
  const history = useHistory()
  const { memberId = '' } = useParams<{ memberId: string }>()
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [rows, setRows] = useState<GameSummaryRow[]>([])

  const load = async () => {
    setLoading(true)
    const v = form.getFieldsValue()
    const res = await getBetHistory({
      memberUserId: memberId,
      statisticBegin: Number(
        dayjs(defaultRangePickerValue[0]).format('YYYYMMDD')
      ),
      statisticEnd: Number(
        dayjs(defaultRangePickerValue[1]).format('YYYYMMDD')
      ),
      current: 1,
      size: 50,
    })
    setRows(res.data)
    setLoading(false)
  }

  useEffect(() => {
    load()
  }, [])

  const columns = [
    {
      title: '遊戲名稱',
      dataIndex: 'gameName',
      render: (_: any, r: GameSummaryRow) => (
        <a
          onClick={() =>
            history.push(`/agent/members/${memberId}/games/${r.gameId}/orders`)
          }
        >
          {r.gameName}
        </a>
      ),
    },
    { title: '投注金額', dataIndex: 'validBetAmount' },
    { title: '派彩金額??', dataIndex: 'settlementAmount' },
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
        <Text type="secondary">（示意）Adam123</Text>
      </div>

      <Form form={form} layout="inline" style={{ marginBottom: 12 }}>
        <Form.Item label="投注時間" field="range">
          <RangePicker style={{ width: 260 }} />
        </Form.Item>
        <Form.Item>
          <Space>
            <Button type="primary" onClick={() => load()}>
              查詢
            </Button>
            <Button
              onClick={() => {
                form.resetFields()
                load()
              }}
            >
              本月
            </Button>
            <Button
              onClick={() => {
                form.resetFields()
                load()
              }}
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
        // summary={() => {
        //   const sumBet = rows.reduce((s, r) => s + r.validBetAmount, 0)
        //   const sumValid = rows.reduce((s, r) => s + r.betCount, 0)
        //   const sumWL = rows.reduce((s, r) => s + r.profit, 0)
        //   return (
        //     <Table.Summary>
        //       <Table.Summary.Row>
        //         <Table.Summary.Cell index={0}>匯總</Table.Summary.Cell>
        //         <Table.Summary.Cell index={1}>{sumBet}</Table.Summary.Cell>
        //         <Table.Summary.Cell index={2}>{sumValid}</Table.Summary.Cell>
        //         <Table.Summary.Cell index={3}>
        //           <Text
        //             style={{
        //               color:
        //                 sumWL < 0 ? '#0a0' : sumWL > 0 ? '#a00' : 'inherit',
        //             }}
        //           >
        //             {sumWL}
        //           </Text>
        //         </Table.Summary.Cell>
        //       </Table.Summary.Row>
        //     </Table.Summary>
        //   )
        // }}
      />
    </>
  )
}

export default GameWinLossPage
