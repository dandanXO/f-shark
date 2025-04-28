import dayjs from '@/utils/timeZone'
import { IAffiliateDataDetailListRequest } from './api/types'
import { ColumnProps } from '@arco-design/web-react/es/Table'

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
      label: t['affiliateData.columns.registrationTime'],
      value: 1,
    },
    {
      label: t['affiliateData.columns.firstDepositTime'],
      value: 2,
    },
    {
      label: t['affiliateData.search.depositTime'],
      value: 3,
    },
  ]
}

export const getAffiliateDataDetailColumn = (t: {
  [key: string]: string
}): ColumnProps[] => {
  return [
    {
      title: t['affiliateData.columns.registrationTime'],
      dataIndex: 'createTime',
      align: 'center',
      render: (value) => (value ? dayjs(value).format('YYYY-MM-DD') : '-'),
    },
    {
      title: t['affiliateData.columns.firstDepositTime'],
      dataIndex: 'firstRechargeTime',
      align: 'center',
      render: (value) => (value ? dayjs(value).format('YYYY-MM-DD') : '-'),
    },
    {
      title: t['affiliateData.columns.firstDepositAmount'],
      dataIndex: 'firstRechargeAmount',
      align: 'center',
      render: (value) => value || '-',
    },
    {
      title: t['affiliateData.columns.memberAccount'],
      dataIndex: 'userName',
      align: 'center',
    },
    {
      title: t['affiliateData.columns.validMember'],
      dataIndex: 'vipLevel',
      align: 'center',
      render: (value) =>
        value
          ? t['affiliateData.columns.validMember']
          : t['affiliateData.columns.normalMember'],
    },
    {
      title: t['affiliateData.columns.depositAmount'],
      dataIndex: 'rechargeAmount',
      align: 'center',
      render: (value) => value || '-',
    },
    {
      title: t['affiliateData.columns.withdrawalAmount'],
      dataIndex: 'withdrawAmount',
      align: 'center',
      render: (value) => value || '-',
    },
    {
      title: t['affiliateData.columns.reloadAmount'],
      dataIndex: 'insteadRechargeAmount',
      align: 'center',
      render: (value) => value || '-',
    },
    {
      title: t['affiliateData.columns.eligibleBetAmount'],
      dataIndex: 'validBetAmount',
      align: 'center',
      render: (value) => value || '-',
    },
    {
      title: t['affiliateData.columns.win/LossAmount'],
      dataIndex: 'profit',
      align: 'center',
      render: (value) => value || '-',
    },
    {
      title: t['affiliateData.columns.dividend'],
      dataIndex: 'dividend',
      align: 'center',
      render: (value) => value || '-',
    },
  ]
}
