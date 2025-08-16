import {
  Form,
  FormInstance,
  Select,
  Input,
  Modal,
} from '@arco-design/web-react'
import React, { memo } from 'react'
import useLocale from '@/utils/useLocale'
import local from '../members/locale'
import { area_type } from './constants'
import { regexOfMobileInChina } from '@/regex'

export interface ModalProps {
  /* form */
  form: FormInstance<any, any, string | number | symbol>
  /* modal 显示 */
  visiable: boolean
  /* 取消保存 */
  onCancelModal: () => void
  /* 保存设置 */
  onSubmitModal: () => void
  /* confirm加载状态 */
  confirmLoading?: boolean
}
const CreateModal = memo(
  ({
    form,
    visiable,
    onCancelModal,
    onSubmitModal,
    confirmLoading,
  }: ModalProps) => {
    const t = useLocale(local)

    return (
      <Modal
        title={t['from.add.agent']}
        visible={visiable}
        confirmLoading={confirmLoading}
        onCancel={onCancelModal}
        onConfirm={onSubmitModal}
        unmountOnExit
      >
        <Form form={form}>
          <Form.Item
            label={t['affiliateData.columns.affiliateAccount']}
            labelAlign="left"
            field="userName"
            rules={[
              {
                type: 'string',
                required: true,
                match: /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d]{2,}$/,
                message: t['agent.columns.incorrectFormat'],
              },
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label={t['agent.columns.loginPassword']}
            labelAlign="left"
            field="password"
            rules={[
              {
                type: 'string',
                required: true,
                match: /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d]{6,}$/,
                message: t['agent.columns.passwordHint'],
              },
            ]}
          >
            <Input type="password" />
          </Form.Item>

          <Form.Item
            labelAlign="left"
            field="countryId"
            initialValue={'CHN'}
            rules={[{ required: true }]}
            label={t['detail.registeredArea']}
          >
            <Select
              style={{ width: 140 }}
              options={area_type(t)}
              defaultValue={'CHN'}
            ></Select>
          </Form.Item>
          <Form.Item
            rules={[
              {
                type: 'string',
                required: true,
                match: regexOfMobileInChina,
                message: t['agent.columns.mobileNumberTips'],
              },
            ]}
            wrapperCol={{ span: 8 }}
            labelCol={{ span: 7 }}
            label={`${t['agent.columns.phoneNumber']}(+86)`}
            labelAlign="left"
            field="telephone"
          >
            <Input />
          </Form.Item>

          <Form.Item label={t['constants.coin']}>
            <span> CNY</span>
          </Form.Item>
        </Form>
      </Modal>
    )
  }
)

export default CreateModal
