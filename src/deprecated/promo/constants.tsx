import { ColumnProps } from '@arco-design/web-react/es/Table'
import { Button } from '@arco-design/web-react'
export const sponsoredStatusOptions = (t: { [key: string]: string }) => [
  { value: 0, label: t['table.disable'] },
  { value: 1, label: t['table.normal'] },
]

export function getSponsoredLinksColumns(
  t: {
    [key: string]: string
  },
  callback: (record: Record<string, any>, type: string) => Promise<void>
): ColumnProps[] {
  return [
    {
      title: t['sponsoredLinksTable.columns.sponsoredLinks'],
      dataIndex: 'link',
      align: 'center' as const,
      width: 200,
      render: (value) => {
        return <span style={{ whiteSpace: 'normal' }}>{value}</span>
      },
    },
    {
      title: t['sponsoredLinksTable.columns.type'],
      dataIndex: 'exclusiveStatus',
      align: 'center' as const,
      width: 100,
      render: (value) =>
        value === 1
          ? t['sponsoredLinksTable.exclusive.domain.normalSync']
          : t['sponsoredLinksTable.exclusive.domain.exclusiveSync'],
    },
    {
      title: t['sponsoredLinksTable.columns.domainStatus'],
      dataIndex: 'enable',
      align: 'center' as const,
      width: 75,
      render: (value) => {
        return sponsoredStatusOptions(t)?.find(
          (item) => item.value === Number(value)
        )?.label
      },
    },
    {
      title: t['sponsoredLinksTable.columns.numberOfRegisteredPeople'],
      dataIndex: 'newMembers',
      align: 'center' as const,
      width: 110,
    },
    {
      title: t['sponsoredLinksTable.columns.numberOfFirstRecharedPeople'],
      dataIndex: 'firstRechargeMemberCount',
      align: 'center' as const,
      width: 100,
    },
    {
      title: t['sponsoredLinksTable.columns.numberOfRecharedPeople'],
      dataIndex: 'rechargeMemberCount',
      align: 'center' as const,
      width: 120,
    },
    {
      title: t['sponsoredLinksTable.columns.rechargedAmount'],
      dataIndex: 'rechargeAmount',
      align: 'center' as const,
      width: 100,
    },
    {
      title: t['sponsoredLinksTable.columns.numberOfWithdrawPeople'],
      dataIndex: 'withdrawMemberCount',
      align: 'center' as const,
      width: 120,
    },
    {
      title: t['sponsoredLinksTable.columns.withdrawAmount'],
      dataIndex: 'withdrawAmount',
      width: 120,
      align: 'center' as const,
    },
    {
      title: t['sponsoredLinksTable.columns.rechargeAmount'],
      dataIndex: 'insteadRechargeAmount',
      align: 'center' as const,
      width: 100,
    },
    {
      title: t['sponsoredLinksTable.columns.validBetAmount'],
      dataIndex: 'validBetAmount',
      align: 'center' as const,
      width: 120,
    },
    {
      title: t['sponsoredLinksTable.columns.companyProfit'],
      dataIndex: 'companyProfitAmount',
      align: 'center' as const,
      width: 110,
    },
    {
      title: t['sponsoredLinksTable.columns.platformFee'],
      dataIndex: 'platformFee',
      align: 'center' as const,
      width: 85,
    },
    {
      title: t['sponsoredLinksTable.columns.dividend'],
      dataIndex: 'dividend',
      align: 'center' as const,
      width: 100,
    },
    {
      title: t['sponsoredLinksTable.columns.rebate'],
      dataIndex: 'rebate',
      align: 'center' as const,
      width: 75,
    },

    {
      title: t['sponsoredLinksTable.columns.operate'],
      dataIndex: 'operate',
      align: 'center' as const,
      width: 120,
      fixed: 'right',
      render: (_, record) => {
        return (
          <Button
            type="primary"
            size="small"
            onClick={() => callback(record, 'export')}
          >
            {t['table.export']}
          </Button>
        )
      },
    },
  ]
}
