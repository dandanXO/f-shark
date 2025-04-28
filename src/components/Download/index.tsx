import { Card } from '@arco-design/web-react'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import styles from './style/index.module.less'
import { IconDown } from '@arco-design/web-react/icon'
import cs from 'classnames'
import { getExportExcelList } from '@/service/common'
import { useRequest } from 'ahooks'
import dayjs from '@/utils/timeZone'
import eventBus from '@/utils/eventBus'
import useLocale from '@/utils/useLocale'
import { domain } from '@fenix/sdk'
// import { getAwsHost } from '@fenix/sdk/dist/utils/domain'
const status_list = (t) => {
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

export default function Download() {
  const [visible, setVisible] = useState(false)
  const t = useLocale()
  const detailRef = useRef(null)

  const toggleVisible = (e) => {
    e.stopPropagation()
    setVisible(!visible)
  }

  const { data, refresh } = useRequest(async () => {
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

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        detailRef.current &&
        !detailRef.current.contains(event.target) &&
        event.target.id !== 'exportExcel'
      ) {
        setVisible(false)
      }
    }

    document.addEventListener('click', handleClickOutside)
    return () => {
      document.removeEventListener('click', handleClickOutside)
    }
  }, [])

  const filteredData = useMemo(() => {
    return (
      data
        ?.map((item) => {
          return {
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

  const handleDownload = async (e, item) => {
    e.stopPropagation()
    const { status, filePath, title } = item
    if (status === 2) {
      const url = `${domain.getAwsHost()}${filePath}`
      const a_dom = document.getElementById('exportExcel') as HTMLAnchorElement
      a_dom.download = title
      a_dom.href = url
      a_dom.click()
      /* const res = await getExcel(url)
      Message.success('下载成功')
      const blob = new Blob([res.data], {
        type: 'application/vnd.ms-excel',
      })
      const a_dom = document.getElementById('exportExcel') as HTMLAnchorElement
      a_dom.download = title
      a_dom.href = window.URL.createObjectURL(blob)
      a_dom.click() */
    }
  }
  return (
    <div className={styles['download']}>
      <div className={styles['title']} onClick={toggleVisible}>
        {t['downloadList']}
        {filteredData.length}{' '}
        <IconDown
          className={cs(styles['icon'], {
            [styles['visible']]: visible,
          })}
        />
      </div>
      {visible && (
        <Card className={styles['detail']} ref={detailRef}>
          <div className={styles['scroll-list-container']}>
            <ul>
              {filteredData.map((item, index) => {
                console.log(item)

                return (
                  <li key={index}>
                    <div>{item.formatedTime}</div>
                    <div title={item.title}>{item.title}</div>
                    <div
                      className={styles['status' + item.status]}
                      onClick={(e) => handleDownload(e, item)}
                    >
                      {item.label}{' '}
                      {/* {item.status === -1 && (
                        <IconRefresh style={{ cursor: 'pointer' }} />
                      )} */}
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
          <div className={styles['footer']}>{t['export.fileUploadFailed']}</div>
        </Card>
      )}
    </div>
  )
}
