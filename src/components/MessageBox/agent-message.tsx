import React, { useState, useCallback, useMemo } from 'react'
import { List, Button, Card, Message } from '@arco-design/web-react'
import { usePagination } from 'ahooks'
import styles from './styles/index.module.less'
import MessageModal, { MessageModalProps } from './modal'
import { getAgentMessageList, getHasRead, geAllReadCount } from './api'
import dayjs from '@/utils/timeZone'
import { isEmpty } from 'lodash'
import useLocale from '@/utils/useLocale'

export default function AgentMessage({ parentRefreshs }) {
  const t = useLocale()
  // modal数据
  const [messageModalData, setMessageModalData] =
    useState<MessageModalProps | null>()
  // const { data, refresh } = useRequest(async () => {
  //   return await getAgentMessageList({ messageType: 1 })
  // })

  const { data, loading, pagination, refresh } = usePagination(
    async ({ current, pageSize }) => {
      const res = await getAgentMessageList({
        current,
        size: pageSize,
        messageType: 1,
      })
      return {
        total: res.data.total,
        list: res.data.records,
      }
    },
    {
      defaultPageSize: 3,
      defaultCurrent: 1,
      loadingDelay: 100,
    }
  )

  // 过滤掉富文本的img标签
  function filterImgTags(html: string): string {
    const filteredHtml = html?.replace(/<img\b[^>]*>/gi, '')
    return filteredHtml
  }
  // 关闭弹窗
  const handleModalCancel = useCallback(() => {
    setMessageModalData({
      ...messageModalData,
      visiable: false,
    })
    refresh()
  }, [messageModalData, refresh])
  // 提交
  const handleModalSubmit = useCallback(() => {
    handleModalCancel()
  }, [handleModalCancel])

  // 塞选出没有已读的id
  const unreadIdList = useMemo(() => {
    const result = data?.list
      ?.filter((item) => {
        return item.status === 1
      })
      ?.map((item) => item.id)
    return result
  }, [data])

  // 全部已读
  const handleAllRead = useCallback(async () => {
    if (isEmpty(unreadIdList)) {
      return
    }

    await geAllReadCount({ messageType: 1 })
    refresh()
    parentRefreshs()
    Message.success(t['message.allRead'])
  }, [refresh, parentRefreshs, unreadIdList, t])

  // 弹窗消息详情
  const hanleMessageModal = useCallback(
    async (record) => {
      // 表示未读
      if (record.status) {
        await getHasRead({ id: record.id, messageType: 1 })
        parentRefreshs()
        Message.success(t['notification.read'])
      }
      setMessageModalData({
        ...messageModalData,
        visiable: true,
        ...record,
      })
    },
    [messageModalData, parentRefreshs, t]
  )

  return (
    <>
      <Card style={{ width: 800 }} hoverable bordered>
        <div style={{ margin: '0 auto', width: '80%' }}>
          <div className={styles['app-container']}>
            <div className={styles['announcement']}>
              {t['notification.announcement']}
            </div>
            <Button type="primary" size="mini" onClick={handleAllRead}>
              {t['notification.allRead']}
            </Button>
          </div>
          <List
            wrapperStyle={{ maxWidth: '100%' }}
            bordered
            size={'small'}
            dataSource={data && data?.list}
            loading={loading}
            pagination={{
              ...pagination,
              showTotal: true,
              pageSizeChangeResetCurrent: true,
              showJumper: true,
            }}
            render={(item, index) => (
              <List.Item
                key={index}
                actionLayout="vertical"
                onClick={() => hanleMessageModal(item)}
                style={{
                  backgroundColor: '#f2f2f2',
                  marginTop: index === 0 ? 0 : 5,
                }}
                extra={
                  <div>
                    <div>
                      {item.createTime
                        ? dayjs(item.createTime).format('YYYY-MM-DD HH:mm:ss')
                        : ''}
                    </div>
                    {item.status ? <div className={styles['red']}></div> : null}
                  </div>
                }
              >
                <List.Item.Meta
                  title={item.title}
                  description={
                    <div
                      style={{ height: 30 }}
                      dangerouslySetInnerHTML={{
                        __html: filterImgTags(item.message),
                      }}
                    />
                  }
                  style={{ cursor: 'pointer' }}
                />
              </List.Item>
            )}
          />
          {/* <div style={{ marginTop: -25 }}>
            {`${t['notification.similiar']} ${
              data?.data?.records.length || 0
            } ${t['notification.data']}`}
          </div> */}
        </div>
      </Card>

      <MessageModal
        visiable={messageModalData?.visiable}
        {...messageModalData}
        onSubmitModal={handleModalSubmit}
        onCancelModal={handleModalCancel}
      />
    </>
  )
}
