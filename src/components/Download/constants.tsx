import { Button } from '@arco-design/web-react'
import { ColumnProps } from '@arco-design/web-react/es/Table'

export function getColumns(
  t: { [key: string]: string },
  tableCallback: any
): ColumnProps[] {
  return [
    {
      title: t['download.columns.id'],
      dataIndex: 'id',
      align: 'center',
    },
    {
      title: t['download.columns.file'],
      dataIndex: 'title',
      align: 'center',
    },
    {
      title: t['download.columns.date'],
      dataIndex: 'formatedTime',
      align: 'center',
    },
    {
      title: t['download.columns.status'],
      dataIndex: 'status',
      align: 'center',
      render: (value, record) => {
        if (value === 1) {
          return <Button style={{ color: '#072ca6' }}>{record.label}</Button>
        } else if (value === 2) {
          return <Button style={{ color: '#008026' }}>{record.label}</Button>
        } else {
          return <Button style={{ color: '#cb272d' }}>{record.label}</Button>
        }
      },
    },
    {
      title: t['download.columns.operate'],
      dataIndex: 'operate',
      align: 'center',
      width: 200,
      render: (_, record) => {
        return (
          <>
            <Button
              type="text"
              onClick={() => {
                tableCallback('download', record)
              }}
            >
              下载
            </Button>
            {/* <Button
              type="text"
              status={'danger'}
              onClick={() => {
                tableCallback('delete', record)
              }}
            >
              删除
            </Button> */}
          </>
        )
      },
    },
  ]
}

export const status_list = (t) => {
  return [
    {
      label: t['components.generation'],
      value: 1,
    },
    {
      label: t['components.download'],
      value: 2,
    },
    {
      label: t['status.fail'],
      value: -1,
    },
  ]
}
