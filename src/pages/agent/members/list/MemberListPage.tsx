// members/list/MemberListPage.tsx
import React, { useEffect, useState } from 'react'
import { useRequest } from 'ahooks'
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
  Checkbox,
  Grid,
} from '@arco-design/web-react'
import { useHistory } from 'react-router-dom'
import {
  DEFAULT_PAGE_SIZE,
  MemberRow,
  defaultRangePickerValue,
} from '../constants'
import { getMemberList, getVipLevelList } from '../api'
import { IVipLevelList } from '../api/types'
import MemberDetailModal from '../detail-modal/MemberDetailModal'
import ProxyModal from '../proxy/ProxyModal'
import dayjs from '@/utils/timeZone'
import styles from '../styles/member-list-page.module.less'
import { setTimeDisplay } from '@/utils/setTimeDisplay'
const { RangePicker } = DatePicker
const Option = Select.Option
const Row = Grid.Row
const Col = Grid.Col

const MemberListPage: React.FC = () => {
  const history = useHistory()
  const [form] = Form.useForm()

  // 資料/狀態
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState<MemberRow[]>([])
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [vipLevelList, setVipLevelList] = useState<any>()

  // 詳情彈窗
  const [detailVisible, setDetailVisible] = useState(false)
  const [currentMember, setCurrentMember] = useState<MemberRow | null>(null)
  const [proxyVisible, setProxyVisible] = useState(false)

  const load = async (p = page) => {
    setLoading(true)
    try {
      const values = form.getFieldsValue()
      let [rStart, rEnd] = values.range || []
      let [mStart, mEnd] = values.memberTime || []

      const fbStart = dayjs().subtract(89, 'day').startOf('day')
      const fbEnd = dayjs().endOf('day')

      if (!rStart || !rEnd) {
        rStart = fbStart
        rEnd = fbEnd
        form.setFieldsValue({ range: [rStart, rEnd] })
      }
      if (!mStart || !mEnd) {
        mStart = fbStart
        mEnd = fbEnd
        form.setFieldsValue({ memberTime: [mStart, mEnd] })
      }

      const params: any = {
        statisticBeginDate: Number(dayjs(rStart).format('YYYYMMDD')),
        statisticEndDate: Number(dayjs(rEnd).format('YYYYMMDD')),
        beginTime: dayjs(mStart).valueOf(),
        endTime: dayjs(mEnd).valueOf(),
        timeType: values.searchType === 'createTime' ? 1 : 4,
        memberUserName: values.account,
        matchType: values.fuzzy ? 'LIKE' : 'EQ',
      }

      if (values.vipLevel !== 'all') params.vipLevels = [values.vipLevel]
      else delete params.vipLevels
      if (values.active !== 'all') params.validMember = values.active
      else delete params.validMember
      if (values.memberUserName) params.memberUserName = values.account

      const res = await getMemberList(params)
      setData(res.data?.records)
      setTotal(res.data.total)
    } catch (e) {
      Message.error('載入失敗')
      // console.error(e);
    } finally {
      setLoading(false)
    }
  }

  useRequest(async () => {
    const { data } = await getVipLevelList()
    data.unshift({ level: 0, levelName: 'V0' })
    setVipLevelList(
      data.map((item: IVipLevelList) => ({
        value: item.level,
        label: item.levelName.replace('V', 'VIP'),
      }))
    )
  })
  useEffect(() => {
    form.setFieldsValue({ active: 'all', vip: 'all' })
    getVipLevelList()
    load(1)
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
        return dayjs(timeStamp).format('YYYY-MM-DD HH:mm:ss')
      },
    },
    {
      title: '最近登入時間',
      dataIndex: 'loginTime',
      render: (timeStamp) => {
        return dayjs(timeStamp).format('YYYY-MM-DD HH:mm:ss')
      },
    },
    {
      title: '會員帳號',
      dataIndex: 'userName',
      render: (_: any, r: MemberRow) => (
        <a
          style={{ cursor: 'pointer', color: '#165dff' }}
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
      dataIndex: 'vipLevel',
      render: (level) => {
        if (level > 0) return <Tag color="red">有效</Tag>
        else return <Tag color="green">無效</Tag>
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
          <Button type={'outline'} onClick={() => openDetail(r)}>
            詳情
          </Button>
          <Button
            type={'outline'}
            onClick={() => {
              setCurrentMember(r)
              setProxyVisible(true)
            }}
          >
            代充
          </Button>
        </Space>
      ),
    },
  ]

  return (
    <>
      <Form
        form={form}
        layout="inline"
        style={{ marginBottom: 12 }}
        size="small"
      >
        <Form.Item
          label="數據時間段"
          field="range"
          initialValue={defaultRangePickerValue}
        >
          <DatePicker.RangePicker allowClear style={{ width: 240 }} />
        </Form.Item>

        <Form.Item>
          <Form.Item field="searchType" noStyle initialValue="createTime">
            <Select style={{ width: 140 }}>
              <Select.Option value="createTime">會員註冊時間</Select.Option>
              <Select.Option value="loginTime">會員登入時間</Select.Option>
            </Select>
          </Form.Item>
          <span style={{ margin: '0 8px' }} />
          <Form.Item
            field="memberTime"
            noStyle
            initialValue={defaultRangePickerValue}
          >
            <DatePicker.RangePicker allowClear style={{ width: 240 }} />
          </Form.Item>
        </Form.Item>

        <Form.Item label="有效會員" field="active" initialValue="all">
          <Select style={{ width: 120 }}>
            <Select.Option value="all">全部</Select.Option>
            <Select.Option value={true}>有效</Select.Option>
            <Select.Option value={false}>無效</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item label="VIP等級" field="vipLevel" initialValue="all">
          <Select style={{ width: 120 }} options={vipLevelList}>
            <Select.Option value="all">全部</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item label="會員帳號" field="account">
          <Input placeholder="輸入帳號" allowClear style={{ width: 140 }} />
        </Form.Item>

        <Form.Item field="fuzzy">
          <Checkbox>模糊搜尋</Checkbox>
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
          </Space>
        </Form.Item>
      </Form>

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
