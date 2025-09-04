import React, { useState, useCallback, useMemo } from 'react'
import { List, Button, Card, Message, Typography } from '@arco-design/web-react'
import { usePagination } from 'ahooks'
import styles from './styles/index.module.less'
import MessageModal, { MessageModalProps } from './modal'
import { getAgentMessageList, getHasRead, geAllReadCount } from './api'
import dayjs from '@/utils/timeZone'
import { isEmpty } from 'lodash'
import useLocale from '@/utils/useLocale'
const { Title } = Typography
export default function Mail() {
  // t
  const t = useLocale()
  // modal数据
  const [messageModalData, setMessageModalData] =
    useState<MessageModalProps | null>()
  // 刷新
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
      defaultPageSize: 6,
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
    Message.success(t['message.allRead'])
  }, [refresh, unreadIdList, t])

  // 弹窗消息详情
  const hanleMessageModal = useCallback(
    async (record) => {
      // 表示未读
      if (record.status) {
        await getHasRead({ id: record.id, messageType: 1 })
        Message.success(t['notification.read'])
      }
      setMessageModalData({
        ...messageModalData,
        visiable: true,
        ...record,
      })
    },
    [messageModalData, t]
  )

  return (
    <Card className={styles['card']}>
      <div className={styles['app-container']}>
        <div className={styles['announcement']}>
          {t['notification.announcement']}
        </div>
        <Button
          type="primary"
          onClick={handleAllRead}
          style={{ marginTop: 15, borderRadius: '4px' }}
        >
          {t['notification.allRead']}
        </Button>
      </div>
      <div style={{ margin: '0 auto' }}>
        <List
          wrapperStyle={{ maxWidth: '100%' }}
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
                marginTop: index === 0 ? 0 : 5,
              }}
              extra={
                <div>
                  <div>
                    {item.createTime
                      ? dayjs(item.createTime).format('YYYY-MM-DD HH:mm:ss')
                      : ''}
                  </div>
                  {item.status ? (
                    <div className={styles['red']}>新邮件</div>
                  ) : null}
                </div>
              }
            >
              <List.Item.Meta
                title={item.title}
                description={
                  <div
                    style={{ height: 20 }}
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
        <MessageModal
          visiable={messageModalData?.visiable}
          {...messageModalData}
          onSubmitModal={handleModalSubmit}
          onCancelModal={handleModalCancel}
        />
      </div>
    </Card>
  )
}
