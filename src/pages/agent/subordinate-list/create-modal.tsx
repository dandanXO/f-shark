import {
  Form,
  FormInstance,
  Select,
  Input,
  Modal,
} from '@arco-design/web-react'
import React, { memo } from 'react'
import styles from './styles/index.module.less'
import useLocale from '@/utils/useLocale'
import local from '../members/locale'
import { area_type, agentTypeOptions } from './constants'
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
        className={styles["custom-modal"]}
        title={<><span>{t['from.add.agent']}</span><br /><span className={styles["sub-title"]}>{t['from.add.tips']}</span></>}
        visible={visiable}
        confirmLoading={confirmLoading}
        onCancel={onCancelModal}
        onConfirm={onSubmitModal}
        unmountOnExit
      >
        <Form form={form}>
          <Form.Item
            labelAlign="right"
            field="agentType"
            initialValue={0}
            rules={[{ required: true }]}
            label={t['subordinateList.columns.agentType'] + ':'}
            labelCol={{ span: 6 }}
            wrapperCol={{ span: 16 }}
          >
            <Select
              style={{ width: 140 }}
              options={agentTypeOptions(t)}
              defaultValue={0}
            ></Select>
          </Form.Item> 
          <Form.Item
            label={t['subordinateList.columns.affiliateAccount'] + ':'}
            labelCol={{ span: 6 }}
            wrapperCol={{ span: 16 }}
            labelAlign="right"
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
            label={t['agent.columns.loginPassword'] + ':'}
            labelCol={{ span: 6 }}
            wrapperCol={{ span: 16 }}
            labelAlign="right"
            field="password"
            rules={[
              {
                type: 'string',
                required: true,
                match: /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d]{8,}$/,
                message: t['agent.columns.passwordHint'],
              },
            ]}
          >
            <Input type="password" />
          </Form.Item>
          <Form.Item
            shouldUpdate
            noStyle
          >
            {(values) => (
              <Form.Item
                rules={[
                  {
                    type: 'string',
                    match: regexOfMobileInChina,
                    message: t['agent.columns.mobileNumberTips'],
                  },
                  ...(values.agentType === 1
                    ? [
                        {
                          required: true,
                          message: t['agent.columns.mobileNumberTips'],
                        },
                      ]
                    : []),
                ]}
                label={t['agent.columns.phoneNumber'] + ':'}
                labelCol={{ span: 6 }}
                wrapperCol={{ span: 16 }}
                labelAlign="right"
                field="telephone"
              >
                <Input />
              </Form.Item>
            )}
          </Form.Item>
        </Form>
      </Modal>
    )
  }
)

export default CreateModal
