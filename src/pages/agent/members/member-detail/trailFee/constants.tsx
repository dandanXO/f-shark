import { ColumnProps } from '@arco-design/web-react/es/Table'
import { Typography } from '@arco-design/web-react'
import dayjs from '@/utils/timeZone'
const { Text } = Typography

export const recharge_status_options = [
  { value: 0, label: '待支付' },
  { value: 1, label: '支付成功' },
  { value: 2, label: '超时撤销' },
  { value: 3, label: '会员撤销' },
  { value: 4, label: '补单审核中' },
  { value: 5, label: '补单审核通过' },
  { value: 6, label: '补单审核未通过' },
]
// 头部
export const MemberHeader = [
  {
    key: 'id',
    title: '会员ID',
  },
  {
    key: 'username',
    title: '会员名',
  },
  {
    key: 'parentName',
    title: '代理',
  },
  {
    key: 'userLevel',
    title: '会员层',
  },
  {
    key: 'balance',
    title: '余额',
  },
  {
    key: 'vipLevel',
    title: 'VIP等级',
  },
  {
    key: 'status',
    title: '状态',
    render: (item) => {
      return recharge_status_options.find(
        (status) => status.value == item.status
      )?.label
    },
  },
]

// 体验金记录相关

export function getAgentRechargHistoryColumns(t: {
  [key: string]: string
}): ColumnProps[] {
  return [
    {
      title: t['rechargHistoryTable.columns.experienceGoldRechargeTime'],
      dataIndex: 'createTime',
      align: 'center',
      render: (timeStamp) => dayjs(timeStamp).format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      title: t['rechargHistoryTable.columns.experienceGoldSingleNumber'],
      dataIndex: 'orderId',
      align: 'center',
    },

    {
      title: t['rechargHistoryTable.columns.experienceGoldAmount'],
      dataIndex: 'amount',
      align: 'center',
    },
  ]
}
