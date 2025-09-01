import { Form, Modal, Input } from '@arco-design/web-react'
import { memo } from 'react'
import useLocale from '@/utils/useLocale'

export interface PasswordModalProps {
  form: any
  /* modal是否可见 */
  visiable: boolean
  /* confirm加载状态 */
  confirmLoading?: boolean
  /* 提交 */
  onSubmitModal: () => void
  /* 取消保存 */
  onCancelModal: () => void
}

const PasswordModal = memo(
  ({
    form,
    visiable,
    confirmLoading,
    onCancelModal,
    onSubmitModal,
  }: PasswordModalProps) => {
    const t = useLocale()
    return (
      <Modal
        title={t['navbar.changePassword']}
        visible={visiable}
        confirmLoading={confirmLoading}
        onCancel={onCancelModal}
        onOk={onSubmitModal}
        unmountOnExit
        style={{ width: 600 }}
      >
        <Form form={form} autoComplete="off">
          <Form.Item
            field="oldPwd"
            label={t['navbar.currentPassword']}
            rules={[
              {
                required: true,
                match: /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d]{6,}$/,
                message: t['navbar.passwordHint'],
              },
            ]}
          >
            <Input.Password defaultValue="password" style={{ width: 350 }} />
          </Form.Item>
          <Form.Item
            rules={[
              {
                required: true,
                match: /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d]{6,}$/,
                message: t['navbar.passwordHint'],
              },
            ]}
            label={t['navbar.newPassword']}
            field="newPwd"
          >
            <Input.Password defaultValue="password" style={{ width: 350 }} />
          </Form.Item>
          <Form.Item
            label={t['navbar.confirmPassword']}
            field="confirmNewPwd"
            rules={[
              {
                required: true,
                match: /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d]{6,}$/,
                message: t['navbar.passwordHint'],
              },
            ]}
          >
            <Input.Password defaultValue="password" style={{ width: 350 }} />
          </Form.Item>
        </Form>
      </Modal>
    )
  }
)

export default PasswordModal
