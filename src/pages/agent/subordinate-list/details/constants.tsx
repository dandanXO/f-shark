import dayjs from '@/utils/timeZone'
import { IAffiliateDataDetailListRequest } from './api/types'
import { ColumnProps } from '@arco-design/web-react/es/Table'
import { amountFilter } from '@/utils/common'

export const defaultRangePickerValue = [
  dayjs().subtract(29, 'days').startOf('d').valueOf(),
  dayjs().endOf('d').valueOf(),
]

export type AffiliateDataDetailListSearchProps = Omit<
  IAffiliateDataDetailListRequest,
  'size' | 'current'
>

export const getTimeType = (t: { [key: string]: string }) => {
  return [
    {
      label: t['subordinateList.detail.columns.registrationTime'],
      value: 1,
    },
    // {
    //   label: t['subordinateList.detail.columns.firstDepositTime'],
    //   value: 2,
    // },
    // {
    //   label: t['subordinateList.detail.column.depositTime'],
    //   value: 3,
    // },
    {
      label: t['subordinateList.detail.columns.loginTime'],
      value: 4,
    },
  ]
}

export const allOptions = (t: { [key: string]: string }) => {
  return [
    {
      label: t['subordinateList.columns.all'],
      value: -1,
    },
  ]
}

export const validMemberOptions = (t: { [key: string]: string }) => {
  return [
    {
      label: t['subordinateList.detail.columns.valid'],
      value: 1,
    },
    {
      label: t['subordinateList.detail.columns.noValid'],
      value: 0,
    },
  ]
}

export const getAffiliateDataDetailColumn = (t: {
  [key: string]: string
}): ColumnProps[] => {
  return [
    {
      title: t['subordinateList.detail.columns.registrationTime'],
      dataIndex: 'createTime',
      align: 'center',
      width: 180,
      render: (value) =>
        value ? dayjs(value).format('YYYY/MM/DD HH:mm:ss') : '-',
    },
    {
      title: t['subordinateList.detail.columns.loginTime'],
      dataIndex: 'loginTime',
      align: 'center',
      width: 180,
      render: (value) =>
        value ? dayjs(value).format('YYYY/MM/DD HH:mm:ss') : '-',
    },
    {
      title: t['subordinateList.detail.columns.memberAccount'],
      dataIndex: 'userName',
      align: 'center',
      render: (value) => {
        return <strong>{value || '-'}</strong>
      },
    },
    {
      title: t['subordinateList.detail.columns.vipLevel'],
      dataIndex: 'vipLevel',
      align: 'center',
      render: (value) => {
        return 'VIP' + value
      },
    },
    {
      title: t['subordinateList.detail.columns.validMember'],
      align: 'center',
      render: (value, item) =>
        item?.vipLevel ? (
          <span style={{ color: 'red' }}>
            {t['subordinateList.detail.columns.valid']}
          </span>
        ) : (
          <span style={{ color: 'green' }}>
            {t['subordinateList.detail.columns.noValid']}
          </span>
        ),
    },
    {
      title: t['subordinateList.detail.columns.firstDepositAmount'],
      dataIndex: 'firstRechargeAmount',
      align: 'center',
      render: (value) => amountFilter(value),
    },
    {
      title: t['subordinateList.detail.columns.depositAmount'],
      dataIndex: 'rechargeAmount',
      align: 'center',
      render: (value) => amountFilter(value),
    },
    {
      title: t['subordinateList.detail.columns.reloadAmount'],
      dataIndex: 'insteadRechargeAmount',
      align: 'center',
      render: (value) => amountFilter(value),
    },
    {
      title: t['subordinateList.detail.columns.win/LossAmount'],
      dataIndex: 'profit',
      align: 'center',
      render: (value) => {
        const profit = value * -1
        if (profit > 0)
          return (
            <span style={{ color: 'red' }}>
              {amountFilter(profit, { symbol: true })}
            </span>
          )
        else if (profit < 0)
          return <span style={{ color: 'green' }}>{amountFilter(profit)}</span>
        else return amountFilter(value)
      },
    },
  ]
}
