// members/list/MemberListPage.tsx
import React, { useEffect, useState } from 'react'
import {
  Button,
  DatePicker,
  Form,
  Input,
  Select,
  Space,
  Table,
  Tag,
  Message,
} from '@arco-design/web-react'
import { useHistory } from 'react-router-dom'
import {
  DEFAULT_PAGE_SIZE,
  MemberRow,
  defaultRangePickerValue,
} from '../constants'
import { fetchMembers } from '../api/fetchers'
import { getMemberList } from '../api'
import MemberDetailModal from '../detail-modal/MemberDetailModal'
import ProxyModal from '../proxy/ProxyModal'
import dayjs from '@/utils/timeZone'
import { setTimeDisplay } from '@/utils/setTimeDisplay'
// export const defaultRangePickerValue = [
//   dayjs().subtract(29, 'days').startOf('d'),
//   dayjs().endOf('d'),
// ] as any
const { RangePicker } = DatePicker
const Option = Select.Option

const MemberListPage: React.FC = () => {
  const history = useHistory()
  const [form] = Form.useForm()

  // 資料/狀態
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState<MemberRow[]>([])
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)

  // 詳情彈窗
  const [detailVisible, setDetailVisible] = useState(false)
  const [currentMember, setCurrentMember] = useState<MemberRow | null>(null)
  const [proxyVisible, setProxyVisible] = useState(false)

  const load = async (p = page) => {
    setLoading(true)
    try {
      const values = form.getFieldsValue()
      const res = await getMemberList({
        // beginTime: Number(values.range?.[0]),
        // endTime: Number(values.range?.[1]),
        // vipLevels: values.vip,
        // isActive: values.active,
        current: p,
        size: DEFAULT_PAGE_SIZE,
        memberUserName: '',
        // statisticBeginDate: Number(dayjs(values.range?.[0]).format('YYYYMMDD')),
        // statisticEndDate: Number(dayjs(values.range?.[1]).format('YYYYMMDD')),
        beginTime: Number(defaultRangePickerValue[0]),
        endTime: Number(defaultRangePickerValue[1]),
        statisticBeginDate: Number(
          dayjs(defaultRangePickerValue[0]).format('YYYYMMDD')
        ),
        statisticEndDate: Number(
          dayjs(defaultRangePickerValue[1]).format('YYYYMMDD')
        ),
        timeType: 1,
      })
      setData(res.data?.records)
      setTotal(res.data.total)
    } catch (e) {
      Message.error('載入失敗')
      // console.error(e);
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // 預設條件
    form.setFieldsValue({ active: 'all', vip: 'all' })
    load(1)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const openDetail = (row: MemberRow) => {
    setCurrentMember(row)
    setDetailVisible(true)
  }

  const columns = [
    {
      title: '註冊時間',
      dataIndex: 'createTime',
      render: (timeStamp) => {
        return setTimeDisplay(timeStamp)
      },
    },
    {
      title: '最近登入時間',
      dataIndex: 'loginTime',
      render: (timeStamp) => {
        return setTimeDisplay(timeStamp)
      },
    },
    {
      title: '會員帳號',
      dataIndex: 'userName',
      render: (_: any, r: MemberRow) => (
        <a
          onClick={() =>
            history.push(
              `/agent/members/${r.userId}/games?userName=${r.userName}`
            )
          }
        >
          {r.userName}
        </a>
      ),
    },
    { title: 'VIP等級', dataIndex: 'vipLevel' },
    {
      title: '有效會員',
      dataIndex: 'status',
      render: (status) => {
        if (status === 0 || status === 3) return <Tag color="green">有效</Tag>
        else if (status === 1 || status === 2)
          return <Tag color="red">無效</Tag>
      },
    },
    {
      title: '首充金額',
      dataIndex: 'firstRechargeAmount',
      sorter: (a: MemberRow, b: MemberRow) =>
        a.firstRechargeAmount - b.firstRechargeAmount,
    },
    {
      title: '充值金額',
      dataIndex: 'rechargeAmount',
      sorter: (a: MemberRow, b: MemberRow) =>
        a.rechargeAmount - b.rechargeAmount,
    },
    {
      title: '代充金額',
      dataIndex: 'insteadRechargeAmount',
      sorter: (a: MemberRow, b: MemberRow) =>
        a.insteadRechargeAmount - b.insteadRechargeAmount,
    },
    {
      title: '輸贏',
      dataIndex: 'profit',
      sorter: (a: MemberRow, b: MemberRow) => a.profit - b.profit,
    },
    {
      title: '操作',
      render: (_: any, r: MemberRow) => (
        <Space>
          <a onClick={() => openDetail(r)}>詳情</a>
          <a
            onClick={() => {
              setCurrentMember(r)
              setProxyVisible(true)
            }}
          >
            代充
          </a>
        </Space>
      ),
    },
  ]

  return (
    <>
      {/* 查詢條件 */}
      <Form form={form} layout="inline" style={{ marginBottom: 12 }}>
        <Form.Item label="註冊時間" field="range">
          <RangePicker style={{ width: 260 }} />
        </Form.Item>

        <Form.Item label="有效會員" field="active" initialValue="all">
          <Select style={{ width: 120 }}>
            <Option value="all">全部</Option>
            <Option value="yes">有效</Option>
            <Option value="no">無效</Option>
          </Select>
        </Form.Item>

        <Form.Item label="VIP等級" field="vip" initialValue="all">
          <Select style={{ width: 120 }}>
            <Option value="all">全部</Option>
            <Option value="VIP0">VIP0</Option>
            <Option value="VIP1">VIP1</Option>
            <Option value="VIP2">VIP2</Option>
            <Option value="VIP3">VIP3</Option>
            {/* 需要更多等級就再補 */}
          </Select>
        </Form.Item>

        <Form.Item label="會員帳號" field="keyword">
          <Input placeholder="輸入帳號" style={{ width: 160 }} allowClear />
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

      {/* 資料表 */}
      <Table
        rowKey="id"
        loading={loading}
        columns={columns as any}
        data={data}
        pagination={{
          current: page,
          pageSize: DEFAULT_PAGE_SIZE,
          total,
          showTotal: true,
          onChange: (p) => {
            setPage(p)
            load(p)
          },
        }}
      />

      {/* 會員詳情彈窗（上半灰底 + 下半 5 子頁） */}
      <MemberDetailModal
        visible={detailVisible}
        onClose={() => setDetailVisible(false)}
        member={currentMember}
      />
      <ProxyModal
        visible={proxyVisible}
        onClose={() => setProxyVisible(false)}
        member={currentMember || undefined}
      />
    </>
  )
}

export default MemberListPage
