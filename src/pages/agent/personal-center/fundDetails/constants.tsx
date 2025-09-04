import React from 'react'
import useLocale from '@/utils/useLocale'
import { ColumnProps } from '@arco-design/web-react/es/Table'
import { Tag } from '@arco-design/web-react'
import dayjs from '@/utils/timeZone'
import { map } from 'lodash'
import Money from '@/components/Money'

export const defaultRangePickerValue = [
  dayjs().startOf('d').valueOf(),
  dayjs().endOf('d').valueOf(),
]

export const getTypeOptions = (typeList) => {
  const options = map(typeList, (item: any) => {
    return { value: item.code, label: item.name }
  })
  return options
}

export const statusOptions = (t: { [key: string]: string }) => [
  { value: -1, label: t['AgentDetail.search.all'] },
  { value: 0, label: t['AgentDetail.search.pending'] },
  { value: 1, label: t['AgentDetail.search.ok'] },
  { value: 2, label: t['AgentDetail.search.faliled'] },
]

interface StatusTagProps {
  status: number
}

const StatusTag: React.FC<StatusTagProps> = ({ status }) => {
  const t = useLocale()
  const statusMap = {
    0: { color: 'blue', text: t['menu.change.processing'] },
    1: { color: 'green', text: t['table.success'] },
    2: { color: 'red', text: t['table.fail'] },
  }
  const { color, text } = statusMap[status]
  return <Tag color={color}>{text}</Tag>
}

export function getAgentChangeRecordColumns(t: {
  [key: string]: string
}): ColumnProps[] {
  return [
    {
      width: 180,
      title: t['AgentChangeRecordTable.columns.registrationTime'],
      dataIndex: 'updateTime',
      align: 'center',
      render: (timeStamp) => dayjs(timeStamp).format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      title: t['AgentChangeRecordTable.columns.dealType'],
      dataIndex: 'type',
      align: 'center',
      render: (value) => {
        return (
          transactionOptions()?.filter((item) => {
            return item.value === value
          })?.[0]?.label || '-'
        )
      },
    },
    {
      title: t['AgentChangeRecordTable.member.associated'],
      dataIndex: 'userName',
      align: 'center',
      render: (value) => (value ? value : '-'),
    },
    {
      title: t['AgentChangeRecordTable.columns.amount'],
      dataIndex: 'amount',
      align: 'center',
    },
    {
      title: t['AgentChangeRecordTable.member.fee'],
      dataIndex: 'handlingFee',
      align: 'center',
      render: (value) => <Money value={value} />,
    },
    {
      title: t['AgentChangeRecordTable.member.commission'],
      dataIndex: 'payAmount',
      align: 'center',
      render: (value) => <Money value={value} />,
    },
    {
      title: t['AgentChangeRecordTable.columns.changeBefore'],
      dataIndex: 'amountBefore',
      align: 'center',
    },
    {
      title: t['AgentChangeRecordTable.columns.changeAfter'],
      dataIndex: 'amountAfter',
      align: 'center',
    },

    {
      title: t['AgentChangeRecordTable.columns.orderStutas'],
      dataIndex: 'status',
      align: 'center',
      render: (value) => <StatusTag status={value} />,
    },
    {
      width: 200,
      title: t['AgentChangeRecordTable.columns.orderNo'],
      dataIndex: 'orderId',
      align: 'center',
    },
    {
      title: t['AgentChangeRecordTable.member.remark'],
      dataIndex: 'remark',
      align: 'center',
    },
  ]
}

export const transactionOptions = () => [
  { value: -2, label: '全部' },
  { value: 0, label: '充值' },
  { value: 1, label: '提现' },
  { value: 2, label: '转帐' },
  { value: 3, label: '活动红利' },
  { value: 4, label: '代理代充' },
  { value: 5, label: '加币' },
  { value: 6, label: '减币' },
  { value: 7, label: '佣金结算' },
  { value: 8, label: '红包' },
  { value: 9, label: '打赏' },
  { value: 10, label: '代理代提' },
  { value: -1, label: '未知' },
]
