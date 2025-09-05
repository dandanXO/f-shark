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
import dayjs from 'dayjs'
import { rechargeForOthersPermission } from '@/utils/permission'
import { amountFilter } from '@/utils/common'

const MemberListPage: React.FC = () => {
  const history = useHistory()
  const [form] = Form.useForm()

  const [loading, setLoading] = useState(false)
  const [data, setData] = useState<MemberRow[]>([])
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [vipLevelList, setVipLevelList] = useState<any>()

  const [detailVisible, setDetailVisible] = useState(false)
  const [currentMember, setCurrentMember] = useState<MemberRow | null>(null)
  const [proxyVisible, setProxyVisible] = useState(false)
  const [detailRange, setDetailRange] = useState()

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
        beginTime: dayjs(mStart).startOf('d').valueOf(),
        endTime: dayjs(mEnd).endOf('d').valueOf(),
        timeType: 1,
        memberUserName: values.account,
        matchType: values.fuzzy ? 'LIKE' : 'EQ',
        fuzzySearch: values.fuzzy ? true : false,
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
      Message.error('加载失败')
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

    const vals = form.getFieldsValue()
    let [start, end] = vals?.range || []
    setDetailRange([start, end])
    setDetailVisible(true)
  }

  const columns = [
    {
      title: '注册时间',
      dataIndex: 'createTime',
      sorter: (a, b) => a.createTime - b.createTime,
      render: (timeStamp) => {
        return dayjs(timeStamp).format('YYYY/MM/DD HH:mm:ss')
      },
    },
    // {
    //   title: '最近登录时间',
    //   dataIndex: 'loginTime',
    //   sorter: (a, b) => a.loginTime - b.loginTime,
    //   render: (timeStamp) => {
    //     return dayjs(timeStamp).format('YYYY-MM-DD HH:mm:ss')
    //   },
    // },
    {
      title: '会员账号',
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
    { title: 'VIP等级', dataIndex: 'vipLevel' },
    {
      title: '有效会员',
      dataIndex: 'vipLevel',
      key: 'isActiveMember',
      render: (level) => {
        if (level > 0) return <Tag color="red">有效</Tag>
        else return <Tag color="rgb(82, 196, 26)">无效</Tag>
      },
    },
    {
      title: '首充金额',
      dataIndex: 'firstRechargeAmount',
      sorter: (a: MemberRow, b: MemberRow) =>
        a.firstRechargeAmount - b.firstRechargeAmount,
      render: (v) => amountFilter(v),
    },
    {
      title: '充值金额',
      dataIndex: 'rechargeAmount',
      sorter: (a: MemberRow, b: MemberRow) =>
        a.rechargeAmount - b.rechargeAmount,
      render: (v) => amountFilter(v),
    },
    {
      title: '代充金额',
      dataIndex: 'insteadRechargeAmount',
      sorter: (a: MemberRow, b: MemberRow) =>
        a.insteadRechargeAmount - b.insteadRechargeAmount,
      render: (v) => amountFilter(v),
    },
    {
      title: '输赢',
      dataIndex: 'profit',
      sorter: (a: MemberRow, b: MemberRow) => a.profit - b.profit,
      render: (v: number) => {
        const profit = v * -1
        let color: string | undefined
        if (v == 0) return amountFilter(v)
        else if (profit < 0) color = 'rgb(82, 196, 26)'
        else if (profit > 0) color = 'red'
        return (
          <span style={{ color }}>
            {amountFilter(profit, { symbol: true })}
          </span>
        )
      },
    },
    {
      title: '操作',
      render: (_: any, r: MemberRow) => (
        <Space>
          <Button type={'outline'} onClick={() => openDetail(r)}>
            详情
          </Button>
          {rechargeForOthersPermission() && (
            <Button
              type={'outline'}
              onClick={() => {
                setCurrentMember(r)
                setProxyVisible(true)
              }}
            >
              代充
            </Button>
          )}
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
          label="数据时间段"
          field="range"
          initialValue={defaultRangePickerValue}
        >
          <DatePicker.RangePicker allowClear style={{ width: 240 }} />
        </Form.Item>

        <Form.Item>
          {/* <Form.Item
            field="searchType"
            noStyle
            initialValue="createTime"
          >
            <Select style={{ width: 140 }}>
              <Select.Option value="createTime">会员注册时间</Select.Option>
              <Select.Option value="loginTime">会员登录时间</Select.Option>
            </Select>
          </Form.Item>
          <span style={{ margin: '0 8px' }} /> */}
          <Form.Item
            label="会员注册时间"
            field="memberTime"
            initialValue={defaultRangePickerValue}
          >
            <DatePicker.RangePicker allowClear style={{ width: 240 }} />
          </Form.Item>
        </Form.Item>

        <Form.Item label="有效会员" field="active" initialValue="all">
          <Select style={{ width: 120 }}>
            <Select.Option value="all">全部</Select.Option>
            <Select.Option value={true}>有效</Select.Option>
            <Select.Option value={false}>无效</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item label="VIP等级" field="vipLevel" initialValue="all">
          <Select style={{ width: 120 }} options={vipLevelList}>
            <Select.Option value="all">全部</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item label="会员账号" field="account">
          <Input placeholder="输入账号" allowClear style={{ width: 140 }} />
        </Form.Item>

        <Form.Item field="fuzzy">
          <Checkbox>模糊搜索</Checkbox>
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
              查询
            </Button>
          </Space>
        </Form.Item>
      </Form>

      <Table
        rowKey="userId"
        loading={loading}
        columns={columns as any}
        data={data}
        pagination={{
          current: page,
          pageSize: DEFAULT_PAGE_SIZE,
          total,
          showTotal: true,
          sizeCanChange: true,
          pageSizeChangeResetCurrent: true,
          showJumper: true,
          onChange: (p) => {
            setPage(p)
            load(p)
          },
        }}
      />
      <div style={{ color: 'red', marginTop: '20px' }}>
        <div>红色正数代表公司盈利，绿色负数代表公司成本；</div>
        <div>为保障数据安全及时性，只保留3个自然月内数据；</div>
        <div>有效会员：投注金额达到1000，投注单数达到5单；</div>
        <div>投注金额：会员下注并且已结算的注单金额，不包含取消无效注单；</div>
        <div>下注单数：会员真实下注包含取消、和局、无效、有效订单数量；</div>
        <div>充值金额：只统计会员自己充值的金额；</div>
        <div>代充金额：只统计会员通过代理代充渠道的充值金额；</div>
      </div>

      <MemberDetailModal
        visible={detailVisible}
        onClose={() => setDetailVisible(false)}
        member={currentMember}
        defaultRange={detailRange}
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
