import React, { memo } from 'react'
import { Modal, Form, Input, Button, Message } from '@arco-design/web-react'
import FormItem from '@arco-design/web-react/es/Form/form-item'
import {
  IdeleteBankCardRequest,
  IdeleteCryptoAddressRequest,
} from '../../api/types'
import useForm from '@arco-design/web-react/es/Form/useForm'

import OTPButton from '@/components/OPTButton'
import { deleteBankCard, deleteCryptoAddress } from '../../api'
import useLocale from '@/utils/useLocale'
import locale from '../../locale'
import useWatch from '@arco-design/web-react/es/Form/hooks/useWatch'
import { localCache } from '@fenix/sdk/dist/utils/cache'
import styles from '../../styles/index.module.less'
import { center } from '@turf/turf'
export interface ModalProps {
  /* modal是否可见 */
  visiable: boolean
  /* confirm加载状态 */
  confirmLoading?: boolean
  /* 取消保存 */
  onCancelModal: () => void
  type: 'deleteBankCard' | 'deleteUSDT'
  record: Record<string, any>
  onfresh: (type: 'bank' | 'usdt') => void
}

const BindModal = memo(
  ({
    visiable,
    confirmLoading,
    onCancelModal,
    type,
    record,
    onfresh,
  }: ModalProps) => {
    const [form] = useForm()
    const t = useLocale(locale)
    const user = localCache.getCache('user')

    const unbind = async () => {
      await form.validate()
      if (type === 'deleteBankCard') {
        const values = form.getFieldsValue() as IdeleteBankCardRequest
        await deleteBankCard({ ...values, cardId: record?.cardId })
      } else {
        const values = form.getFieldsValue() as IdeleteCryptoAddressRequest
        await deleteCryptoAddress({ ...values, id: record?.id })
      }
      onCancelModal()
      onfresh(type === 'deleteBankCard' ? 'bank' : 'usdt')
    }

    const code = useWatch('code', form)

    const handleChatwoot = () => {
      if (window && window.$chatwoot) {
        if (user) {
          window.$chatwoot.setUser(`${user.id}`, { name: user.userName })
        }
        window.$chatwoot.toggle('open')
      } else {
        Message.error('Chatwoot is not available')
      }
    }
    return (
      <div>
        <Modal
          visible={visiable}
          confirmLoading={confirmLoading}
          onCancel={onCancelModal}
          alignCenter={false}
          style={{ width: 600 }}
          footer={null}
          title={'验证手机号'}
          className={styles['unBind-modal']}
        >
          <Form form={form}>
            <div className={styles['unBind-modal-tips']}>
              <p>为了您的账户和资金安全，请先完成手机验证</p>
              <h3>{user?.telephone || ''}</h3>
              <p>
                如需修改手机，请<span onClick={handleChatwoot}>联系客服</span>
              </p>
            </div>
            <FormItem
              field="code"
              style={{ marginTop: 20, textAlign: 'center' }}
            >
              <Input
                allowClear
                placeholder="验证码"
                suffix={<OTPButton validateType={type} />}
              />
            </FormItem>
          </Form>
          <footer className={styles.footer}>
            <Button
              type="default"
              onClick={onCancelModal}
              className={styles['cancel-button']}
            >
              {t['table.cancel']}
            </Button>
            <Button
              className={styles['confirm-button']}
              disabled={code === undefined}
              onClick={unbind}
              type="primary"
            >
              {t['global.confirm']}
            </Button>
          </footer>
        </Modal>
      </div>
    )
  }
)

export default BindModal
