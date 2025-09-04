import { Form, Modal, Input } from '@arco-design/web-react'
import { memo } from 'react'
import useLocale from '@/utils/useLocale'
import { regexOfMobileInChina } from '@/regex'
import OTPButton from '@/components/OPTButton'
import styles from './styles/index.module.less'
import { IconMobile } from '@arco-design/web-react/icon'

export interface BindPhoneModalProps {
  form: any
  /* modal是否可见 */
  visiable: boolean
  /* confirm加载状态 */
  confirmLoading?: boolean
  /* 提交 */
  onSubmitModal: () => void
  /* 取消保存 */
  onCancelModal: () => void
  /** 联系客服 */
  handleChatwoot: () => void
}

const BindPhoneModal = memo(
  ({
    form,
    visiable,
    confirmLoading,
    onCancelModal,
    onSubmitModal,
    handleChatwoot,
  }: BindPhoneModalProps) => {
    const t = useLocale()
    const telephone = Form.useWatch('telephone', form)
    return (
      <Modal
        title={t['agent.columns.bindPhone']}
        visible={visiable}
        confirmLoading={confirmLoading}
        onCancel={onCancelModal}
        onOk={onSubmitModal}
        unmountOnExit
        style={{ width: 600 }}
      >
        <Form form={form} autoComplete="off">
          <Form.Item
            rules={[
              {
                type: 'string',
                required: true,
                match: regexOfMobileInChina,
                message: t['agent.columns.mobileNumberTips'],
              },
            ]}
            label={t['agent.columns.phoneNumber']}
            field="telephone"
          >
            <Input
              addBefore={
                <span>
                  <IconMobile />
                  +86
                </span>
              }
              style={{ width: 350 }}
              placeholder={t['agent.columns.phoneNumber']}
            />
          </Form.Item>
          <Form.Item
            field="code"
            label={'验证码'}
            style={{ marginTop: 20 }}
            rules={[
              {
                required: true,
                message: t['agent.columns.mobileCodeTips'],
              },
            ]}
          >
            <Input
              className={styles['bind-phone-modal-input']}
              allowClear
              placeholder={t['agent.columns.phoneTips']}
              style={{ width: 350, paddingRight: 0 }}
              suffix={
                <OTPButton
                  validateType={'bind_telephone'}
                  telArea={'+86'}
                  telephone={telephone}
                />
              }
            />
          </Form.Item>
          <Form.Item label={' '}>
            <div className={styles['bind-phone-modal-tips']}>
              如果未收到验证码，请<span onClick={handleChatwoot}>联系客服</span>
            </div>
          </Form.Item>
        </Form>
      </Modal>
    )
  }
)

export default BindPhoneModal
