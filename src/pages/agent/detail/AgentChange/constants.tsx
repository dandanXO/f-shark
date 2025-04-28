import React from 'react'
import useLocale from '@/utils/useLocale'
import { ColumnProps } from '@arco-design/web-react/es/Table'
import { Tag } from '@arco-design/web-react'
import dayjs from '@/utils/timeZone'
import { map } from 'lodash'

export const defaultRangePickerValue = [
  dayjs().subtract(29, 'days').startOf('d').valueOf(),
  dayjs().endOf('d').valueOf(),
]

export const getTypeOptions = (typeList) => {
  const options = map(typeList, (item: any) => {
    return { value: item.code, label: item.name }
  })
  return options
}

export const statusOptions = (t: { [key: string]: string }) => [
  { value: 0, label: t['menu.change.processing'] },
  { value: 1, label: t['table.success'] },
  { value: 2, label: t['table.fail'] },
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

export function getAgentChangeRecordColumns(
  t: {
    [key: string]: string
  },
  balanceType,
  balanceSubType
): ColumnProps[] {
  return [
    {
      width: 180,
      title: t['AgentChangeRecordTable.columns.registrationTime'],
      dataIndex: 'updateTime',
      align: 'center',
      render: (timeStamp) => dayjs(timeStamp).format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      width: 200,
      title: t['AgentChangeRecordTable.transaction.id'],
      dataIndex: 'orderId',
      align: 'center',
    },
    {
      title: t['AgentChangeRecordTable.columns.orderStutas'],
      dataIndex: 'status',
      align: 'center',
      render: (value) => <StatusTag status={value} />,
    },
    {
      title: t['AgentChangeRecordTable.columns.dealType'],
      dataIndex: 'type',
      align: 'center',
      render: (value, record) => {
        const parent =
          getTypeOptions(balanceType)?.filter((item) => {
            return item.value === value
          })?.[0]?.label || '-'
        const children =
          getTypeOptions(balanceSubType)?.filter((item) => {
            return item.value === record?.subType
          })?.[0]?.label || '-'

        return `${parent}~${children}`
      },
    },

    {
      title: t['AgentChangeRecordTable.columns.amount'],
      dataIndex: 'amount',
      align: 'center',
    },
    // {
    //   title: t['AgentChangeRecordTable.columns.changeBefore'],
    //   dataIndex: 'amountBefore',
    //   align: 'center',
    // },
    {
      title: t['AgentChangeRecordTable.columns.changeAfter'],
      dataIndex: 'amountAfter',
      align: 'center',
    },
    {
      title: t['AgentChangeRecordTable.member.associated'],
      dataIndex: 'agentRechargeMembers',
      align: 'center',
      render: (value) => (value ? value : '-'),
    },
  ]
}
