import React from 'react'
import { Button } from '@arco-design/web-react'
import { ColumnProps } from '@arco-design/web-react/es/Table'
import dayjs from '@/utils/timeZone'
import Ellipsis from '@/components/Ellipsis'

export const status_option = (t) => {
  return [
    {
      label: t['table.normal'],
      value: 0,
    },
    {
      label: t['table.disable'],
      value: 1,
    },
  ]
}

export const getColumns = (
  t: { [key: string]: string },
  callback: (record: Record<string, any>, type: string) => void
): ColumnProps[] => {
  {
    return [
      {
        title: t['subordinateList.columns.affiliateAccount'],
        dataIndex: 'userName',
        width: 160,
        render: (record, item) => {
          return (
            <Button
              type="text"
              onClick={() => {
                callback(item, 'detail')
              }}
            >
              {record}
            </Button>
          )
        },
      },
      {
        title: t['subordinateList.columns.registrationTime'],
        dataIndex: 'createTime',
        width: 160,
        render: (_) => {
          return _ ? dayjs(_).format('YYYY-MM-DD HH:mm:ss') : '-'
        },
      },
      {
        title: t['subordinateList.columns.status'],
        dataIndex: 'status',
        width: 160,
        render: (_) => {
          return status_option(t).find((item) => item.value === _)?.label
        },
      },
    ]
  }
}

export const area_type = (t) => {
  return [
    // {
    //   label: <Ellipsis title={t['area.vietnam']} />,
    //   value: 'VN',
    // },
    {
      label: <Ellipsis title={t['area.China']} />,
      value: 'CHN',
    },
  ]
}
