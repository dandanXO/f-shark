import React from 'react'
import { ColumnProps } from '@arco-design/web-react/es/Table'
import dayjs from '@/utils/timeZone'
import { rechargeForOthersPermission } from '@/utils/permission'
import { Button } from '@arco-design/web-react'
import { IMemberListListRequest } from './api/types'
import { setTimeDisplay } from '@/utils/setTimeDisplay'

export const defaultRangePickerValue = [
  dayjs().subtract(29, 'days').startOf('d'),
  dayjs().endOf('d'),
] as any

export type MemberListSearchProps = Omit<
  IMemberListListRequest,
  'size' | 'current' | 'userId'
>

export interface IMemberInfo {
  userId: number
  createTime: number
}

export const getMemberListColumns = (
  t: { [key: string]: string },
  callback: (record: Record<string, any>, type: string) => Promise<void>
): ColumnProps[] => {
  return [
    {
      title: t['memberList.columns.registerTime'],
      dataIndex: 'createTime',
      align: 'center',
      width: 35,
      render: (timeStamp) => {
        return setTimeDisplay(timeStamp)
      },
    },
    {
      title: t['memberList.columns.memberId'],
      dataIndex: 'userName',
      align: 'center',
      width: 40,
    },
    {
      title: t['memberList.columns.vipLevel'],
      dataIndex: 'vipLevel',
      align: 'center',
      width: 40,
    },
    {
      title: t['memberList.columns.status'],
      dataIndex: 'status',
      align: 'center',
      width: 40,
      render: (status) => {
        if (status === 0 || status === 3)
          return (
            <span style={{ color: 'green' }}>
              {t['memberList.columns.normal']}
            </span>
          )
        else if (status === 1 || status === 2)
          return (
            <span style={{ color: 'red' }}>
              {t['memberList.columns.disable']}
            </span>
          )
      },
    },
    {
      title: t['memberList.columns.firstDepositAmount'],
      dataIndex: 'firstRechargeAmount',
      align: 'center',
      width: 35,
      render: (value) => {
        return value ? value : '-'
      },
    },
    {
      title: t['memberList.columns.firstDepositTime'],
      dataIndex: 'firstRechargeTime',
      align: 'center',
      width: 35,
      render: (timeStamp) => {
        return setTimeDisplay(timeStamp)
      },
    },
    {
      title: t['memberList.columns.TotalDepositNumber'],
      dataIndex: 'rechargeTimes',
      align: 'center',
      width: 40,
      render: (value) => {
        return value ? value : '-'
      },
    },
    {
      title: t['memberList.columns.lastLoginTime'],
      dataIndex: 'loginTime',
      align: 'center',
      width: 35,
      render: (timeStamp) => {
        return setTimeDisplay(timeStamp)
      },
    },
    {
      title: t['memberList.columns.operate'],
      width: 40,
      align: 'center',
      render: (_value, record) => {
        return (
          <>
            {rechargeForOthersPermission() && (
              <Button
                type="outline"
                onClick={() => {
                  callback(record, 'recharge')
                }}
              >
                {t['memberList.columns.replacement']}
              </Button>
            )}
          </>
        )
      },
    },
  ]
}
