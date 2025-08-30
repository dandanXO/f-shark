import { Modal } from '@arco-design/web-react'
import React, { memo } from 'react'
import dayjs from '@/utils/timeZone'
export interface MessageModalProps {
  /* modal是否可见 */
  visiable: boolean
  /* confirm加载状态 */
  confirmLoading?: boolean
  /* 标题 */
  title: string
  /* 内容 */
  message: string
  /* 时间 */
  createTime: string | number
  /* 搜索 */
  onSubmitModal: () => void
  /* 取消保存 */
  onCancelModal: () => void
}

const MessageModal = memo(
  ({
    visiable,
    title,
    message,
    createTime,
    confirmLoading,
    onCancelModal,
    onSubmitModal,
  }: MessageModalProps) => {
    // 处理富文本默认格式
    const handleRichText = (value: string) => {
      // 使用正则表达式找到所有的 img 标签
      const imgRegex = /<img(.*?)>/g
      const imgMatches = value?.match(imgRegex)
      // 对每个 img 标签添加 width 和 height 属性
      if (imgMatches) {
        imgMatches.forEach((imgTag) => {
          const updatedImgTag = imgTag?.replace(
            /<img(.*?)>/,
            '<img$1 width="200" height="200">'
          )
          value = value?.replace(imgTag, updatedImgTag)
        })
      }
      return value
    }

    return (
      <Modal
        title={title}
        visible={visiable}
        confirmLoading={confirmLoading}
        onCancel={onCancelModal}
        onOk={onSubmitModal}
        alignCenter={false}
        unmountOnExit
        style={{ width: 600 }}
      >
        <div
          style={{ textAlign: 'center', overflowWrap: 'break-word' }}
          dangerouslySetInnerHTML={{
            __html: handleRichText(message),
          }}
        ></div>

        <div style={{ textAlign: 'right', marginTop: 20 }}>
          {createTime ? dayjs(createTime).format('YYYY-MM-DD HH:mm:ss') : ''}
        </div>
      </Modal>
    )
  }
)

export default MessageModal
