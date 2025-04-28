import { ColumnProps } from '@arco-design/web-react/es/Table'
import dayjs from '@/utils/timeZone'

export const getAgentRechargHistoryColumns = (t: {
  [key: string]: string
}): ColumnProps[] => {
  return [
    {
      title: t['topUpRecord.columns.topUpTime'],
      dataIndex: 'createTime',
      align: 'center',
      render: (timeStamp) => dayjs(timeStamp).format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      title: t['topUpRecord.columns.topUpId'],
      dataIndex: 'number',
      align: 'center',
    },
    {
      title: t['topUpRecord.columns.depositAmount'],
      dataIndex: 'amount',
      align: 'center',
    },
  ]
}
