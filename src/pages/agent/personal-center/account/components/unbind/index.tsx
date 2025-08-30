import React, { memo } from 'react'
import { Modal, Form, Input, Button } from '@arco-design/web-react'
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

    return (
      <div>
        <Modal
          visible={visiable}
          confirmLoading={confirmLoading}
          onCancel={onCancelModal}
          alignCenter={false}
          style={{ width: 600 }}
          footer={null}
        >
          <Form form={form}>
            <div>
              {t['profile.payment.transaciton.OTPwarning']?.replace(
                '{phone}',
                user?.telephone || ''
              )}
            </div>
            <FormItem field="code" style={{ marginTop: 20 }}>
              <Input
                allowClear
                placeholder="OTP"
                suffix={<OTPButton validateType={type} />}
              />
            </FormItem>
          </Form>

          <Button disabled={code === undefined} onClick={unbind}>
            {t['global.confirm']}
          </Button>
        </Modal>
      </div>
    )
  }
)

export default BindModal
