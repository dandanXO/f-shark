import { Card, Modal, Table, Typography } from '@arco-design/web-react'
import { useEffect, useMemo, useRef } from 'react'
import styles from './style/index.module.less'
import { getExportExcelList } from '@/service/common'
import { useRequest } from 'ahooks'
import dayjs from '@/utils/timeZone'
import eventBus from '@/utils/eventBus'
import useLocale from '@/utils/useLocale'
import { domain } from '@fenix/sdk'
import { getColumns, status_list } from './constants'
import locale from './locale'
// title
const { Title } = Typography

interface DownloadProps {
  visible?: boolean // 是否显示弹窗
  onClose?: () => void // 关闭弹窗的回调函数
}
export default function Download({ visible, onClose }: DownloadProps) {
  const t = useLocale(locale)
  const detailRef = useRef(null)

  const { data, refresh, loading } = useRequest(async () => {
    const { data } = await getExportExcelList({})
    return data
  })

  useEffect(() => {
    let interval = null
    // 订阅事件
    const handleEvent = () => {
      refresh()
    }

    if (visible) {
      refresh()
      interval = setInterval(refresh, 10000)
    } else {
      clearInterval(interval)
    }

    eventBus.on('refetchDownloadList', handleEvent)

    // 在组件卸载时取消订阅
    return () => {
      clearInterval(interval)
      eventBus.off('refetchDownloadList', handleEvent)
    }
  }, [refresh, visible])

  // 数据
  const filteredData = useMemo(() => {
    return (
      data
        ?.map((item) => {
          return {
            id: item.id,
            createTime: item.createTime,
            formatedTime: item.createTime
              ? dayjs(item.createTime).format('YYYY-MM-DD HH:mm:ss')
              : '',
            title: item.title + '.xlsx',
            status: item.status,
            filePath: item.filePath,
            label: status_list(t).find((status) => status.value === item.status)
              ?.label,
          }
        })
        ?.sort((a, b) => b.createTime - a.createTime) || []
    )
  }, [data, t])

  const handleDownload = async (item) => {
    const { status, filePath, title } = item
    if (status === 2) {
      const url = `${domain.getAwsHost()}${filePath}`
      const a_dom = document.getElementById('exportExcel') as HTMLAnchorElement
      a_dom.download = title
      a_dom.href = url
      a_dom.click()
    }
  }

  // tableCallback
  const tableCallback = async (type, record) => {
    debugger
    if (type === 'download') {
      handleDownload(record)
    }
    // if (type === 'delete') {
    // }
  }

  // table columns
  const columns = useMemo(() => {
    return getColumns(t, tableCallback)
  }, [t, tableCallback])

  return (
    <Modal
      visible={visible}
      onCancel={onClose}
      style={{ width: 800 }}
      footer={[]}
    >
      <Card className={styles['detail']} ref={detailRef}>
        <Title heading={5}>{'下载列表'}</Title>
        <Table
          rowKey="id"
          scroll={{ x: true, y: 600 }}
          loading={loading}
          columns={columns}
          data={filteredData}
        />
      </Card>
    </Modal>
  )
}
