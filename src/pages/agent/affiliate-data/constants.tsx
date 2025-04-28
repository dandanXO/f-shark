import React from 'react'
import { Button } from '@arco-design/web-react'
import { ColumnProps } from '@arco-design/web-react/es/Table'
import { IAffiliateStatisticListRequest } from './api/types'
import Ellipsis from '@/components/Ellipsis'

export type AffiliateDataListSearchProps = Omit<
  IAffiliateStatisticListRequest,
  'size' | 'current'
>

export const dateTypeOptions = (t: { [key: string]: string }) => {
  return [
    {
      label: t['affiliateData.search.byDay'],
      value: 1,
    },
    {
      label: t['affiliateData.search.byWeek'],
      value: 2,
    },
    {
      label: t['affiliateData.search.byMonth'],
      value: 3,
    },
  ]
}

export const agentLevelOptions = (t: { [key: string]: string }) => {
  return [
    {
      label: t['affiliateData.search.allAffiliate'],
      value: 0,
    },
    {
      label: t['affiliateData.search.level1Affiliate'],
      value: 1,
    },
    {
      label: t['affiliateData.search.level2Affiliate'],
      value: 2,
    },
    {
      label: t['affiliateData.search.level3Affiliate'],
      value: 3,
    },
  ]
}

export const agentUserTypeOptions = (t: { [key: string]: string }) => {
  return [
    {
      label: t['affiliateData.columns.affiliateAccount'],
      value: 1,
    },
    // {
    //   label: t['affiliateData.columns.upline'],
    //   value: 2,
    // },
  ]
}

export const getAffiliateDataColumn = (
  t: { [key: string]: string },
  callback: (record: Record<string, any>, type: string) => Promise<void>
): ColumnProps[] => {
  return [
    // {
    //   title: t['affiliateData.columns.hierarchy'],
    //   dataIndex: 'agentLevel',
    //   align: 'center',
    //   width: 70,
    // },
    {
      title: t['affiliateData.columns.affiliateAccount'],
      dataIndex: 'agentUserName',
      align: 'center',
      width: 180,
      render: (record, item) => {
        return (
          <Button
            type="text"
            onClick={() => {
              callback(item.agentUserId, 'detail')
            }}
          >
            {record}
          </Button>
        )
      },
    },
    // {
    //   title: t['affiliateData.columns.upline'],
    //   dataIndex: 'parentAgentName',
    //   align: 'center',
    //   render: (value) => value || '-',
    // },
    {
      title: t['affiliateData.columns.numberOfRegisteredMembers'],
      dataIndex: 'newMembers',
      align: 'center',
      render: (value) => value || '-',
    },
    {
      title: t['affiliateData.columns.noOfFTD'],
      dataIndex: 'firstRechargeMemberCount',
      align: 'center',
      render: (value) => value || '-',
    },
    {
      title: t['affiliateData.columns.noOfBettingMember'],
      dataIndex: 'betMemberCount',
      align: 'center',
      render: (value) => value || '-',
    },
    {
      title: t['affiliateData.columns.numberOfEligibleMembers'],
      dataIndex: 'validMemberCount',
      align: 'center',
      render: (value) => value || '-',
    },
    {
      title: t['affiliateData.columns.numberOfDepositMembers'],
      dataIndex: 'rechargeMemberCount',
      align: 'center',
      render: (value) => value || '-',
    },
    {
      title: t['affiliateData.columns.noOfWithdrawal'],
      dataIndex: 'withdrawMemberCount',
      align: 'center',
      render: (value) => value || '-',
    },
    {
      title: t['affiliateData.columns.firstDepositAmount'],
      dataIndex: 'firstRechargeMemberAmount',
      align: 'center',
      render: (value) => value || '-',
    },
    {
      title: t['affiliateData.columns.depositAmount'],
      dataIndex: 'rechargeAmount',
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
      dataIndex: 'companyProfit',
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

export const area_type = (t) => {
  return [
    {
      label: <Ellipsis title={t['area.vietnam']} />,
      value: 'VN',
    },
  ]
}
