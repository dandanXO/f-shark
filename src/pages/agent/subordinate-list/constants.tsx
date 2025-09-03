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

export const defaultdataTimePeriodValue = [
    dayjs().startOf('month').valueOf(),
    dayjs().valueOf(),
  ]

export const allOptions = (t: { [key: string]: string }) => {
  return [
    {
      label: t['subordinateList.columns.all'],
      value: -1,
    },
  ]
}

export const agentTypeOptions = (t: { [key: string]: string }) => {
  return [
    {
      label: t['subordinateList.columns.directAgent'],
      value: 0,
    },
    {
      label: t['subordinateList.columns.jointAgent'],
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
        title: t['subordinateList.columns.registrationTime'],
        dataIndex: 'registerTime',
        render: (value) => {
          return value ? dayjs(value).format('YYYY/MM/DD HH:mm:ss') : '-'
        },
      },
      {
        title: t['subordinateList.columns.affiliateAccount'],
        dataIndex: 'agentUserName',
        // width: 160,
        render: (value) => {
          return <h4>{value || '-'}</h4>
        },
      },
      {
        title: t['subordinateList.columns.agentType'],
        dataIndex: 'agentType',
        width: 200,
        align: 'center',
        render: (value) => {
          const label = agentTypeOptions(t)?.find(
            (item) => item.value === value
          )?.label
          return <h4>{label || '-'}</h4>
        },
      },
      {
        title: t['subordinateList.columns.numberOfRegisteredMembers'],
        dataIndex: 'newMembers',
        width: 200,
        align: 'center',
        render: (value, item) => {
          if (!value) return value
          return (
            <Button
              type="text"
              onClick={() => {
                // if (!value) return
                callback(item, 'detail')
              }}
            >
              {value}
            </Button>
          )
        },
      },
      {
        title: t['subordinateList.columns.win/LossAmount'],
        dataIndex: 'companyProfit',
        align: 'center',
        render: (value) => {
          if (value > 0) return <span style={{color: 'red'}}>{ '+' + value }</span>
          if (value < 0) return <span style={{color: 'green'}}>{ value }</span>
          return value || '-'
        },
      },
      {
        title: t['subordinateList.columns.dividend'],
        dataIndex: 'dividend',
        align: 'center',
        render: (value) => value || '-',
      },
      {
        title: t['subordinateList.columns.rebate'],
        dataIndex: 'rebate',
        align: 'center',
        render: (value) => value || '-',
      },
    ]
  }
}
