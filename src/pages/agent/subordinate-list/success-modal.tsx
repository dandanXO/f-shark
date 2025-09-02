import { Form, Modal, Typography } from '@arco-design/web-react'
import React, { memo } from 'react'
import useLocale from '@/utils/useLocale'
import locale from '../members/locale'
export interface SuccessModalProps {
  form
  /* modal是否可见 */
  visiable: boolean
  /* confirm加载状态 */
  confirmLoading?: boolean
  userName: string
  passWrod: string
  /* 搜索 */
  onSubmitModal: () => void
  /* 取消保存 */
  onCancelModal: () => void
}

const SuccessModal = memo(
  ({
    form,
    visiable,
    confirmLoading,
    userName,
    passWrod,
    onCancelModal,
    onSubmitModal,
  }: SuccessModalProps) => {
    const t = useLocale(locale)
    return (
      <Modal
        title={t['agent.columns.actingSuccessfulCreation']}
        visible={visiable}
        confirmLoading={confirmLoading}
        onCancel={onCancelModal}
        onConfirm={onSubmitModal}
        unmountOnExit
        style={{ width: 600 }}
      >
        <Form form={form} autoComplete="off">
          <Form.Item
            field={'userName'}
            initialValue={0}
            label={t['subordinateList.columns.affiliateAccount'] + ':'}
          >
            <Typography.Text copyable> {userName} </Typography.Text>
          </Form.Item>

          <Form.Item
            label={t['agent.columns.loginPassword'] + ':'}
            field={'passWord'}
          >
            <Typography.Text copyable> {passWrod} </Typography.Text>
          </Form.Item>
        </Form>
      </Modal>
    )
  }
)

export default SuccessModal
