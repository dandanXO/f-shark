import React from 'react'
import { ColumnProps } from '@arco-design/web-react/es/Table'
import { Button } from '@arco-design/web-react'
import dayjs from '@/utils/timeZone'

export function getBindBankColumns(
  t: {
    [key: string]: string
  },
  callback: (record: Record<string, any>, type: string) => Promise<void>
): ColumnProps[] {
  return [
    {
      title: t['bindTable.columns.bank.name'],
      dataIndex: 'bankName',
    },
    {
      title: t['bindTable.columns.bank.no'],
      dataIndex: 'cardNo',
    },
    {
      title: t['bindTable.columns.bank.account'],
      dataIndex: 'name',
    },
    {
      title: t['bindTable.columns.bank.date'],
      dataIndex: 'createTime',
      render: (timeStamp) => dayjs(timeStamp).format('YYYY-MM-DD HH:mm:ss'),
    },
    /* {
      title: t['bindTable.columns.bank.option'],
      dataIndex: 'option',
      render: (_value, record) => {
        return (
          <Button
            onClick={() => {
              callback({ ...record }, 'delete.bank')
            }}
            style={{ marginRight: 10 }}
          >
            {t['edit.delete']}
          </Button>
        )
      },
    }, */
  ]
}

export function getBindUsdtColumns(
  t: {
    [key: string]: string
  },
  callback: (record: Record<string, any>, type: string) => Promise<void>
): ColumnProps[] {
  return [
    {
      title: t['bindTable.columns.usdt.type'],
      dataIndex: 'protocol',
    },
    {
      title: t['bindTable.columns.usdt.address'],
      dataIndex: 'address',
    },
    {
      title: t['bindTable.columns.usdt.alias'],
      dataIndex: 'nickName',
    },
    {
      title: t['bindTable.columns.usdt.date'],
      dataIndex: 'createTime',
      render: (timeStamp) => dayjs(timeStamp).format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      title: t['bindTable.columns.usdt.option'],
      dataIndex: 'option',
      render: (_value, record) => {
        return (
          <Button
            onClick={() => {
              callback({ ...record }, 'delete.usdt')
            }}
            style={{ marginRight: 10 }}
          >
            {t['edit.delete']}
          </Button>
        )
      },
    },
  ]
}
