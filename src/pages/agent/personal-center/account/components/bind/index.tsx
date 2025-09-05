import React, { memo, useMemo, useState } from 'react'
import {
  Modal,
  Steps,
  Divider,
  Form,
  Input,
  Button,
  Select,
} from '@arco-design/web-react'
import FormItem from '@arco-design/web-react/es/Form/form-item'
import { IconLeft, IconRight } from '@arco-design/web-react/icon'
import { IAddBankCardRequest, IaddCryptoAddressRequest } from '../../api/types'
import { domainFilter } from '@/utils/domain'
import useForm from '@arco-design/web-react/es/Form/useForm'
import styles from './index.module.less'
import OTPButton from '@/components/OPTButton'
import {
  addBankCard,
  addCryptoAddress,
  getPlatformBankInfos,
  getUSDTProtocols,
} from '../../api'
import useLocale from '@/utils/useLocale'
import { useRequest } from 'ahooks'
import locale from '../../locale'
import { localCache } from '@fenix/sdk/dist/utils/cache'
import { fetchUserInfo } from '@/service/common'
const Step = Steps.Step

export interface ModalProps {
  /* modal是否可见 */
  visiable: boolean
  /* 取消保存 */
  onCancelModal: () => void
  /* 持卡人 */
  cardHolder?: string
  /* modal数据加载 */
  loading?: boolean
  type: 'bindBankCard' | 'bindUSDT'
  onfresh: (type: 'bank' | 'usdt') => void
}

const BindModal = memo(
  ({ visiable, onCancelModal, cardHolder, type, onfresh }: ModalProps) => {
    const [current, setCurrent] = useState(1)
    const Option = Select.Option
    const [form] = useForm()
    const t = useLocale(locale)
    const user = localCache.getCache('user')

    // 获取平台银行卡列表
    const { data: bankList, loading: bankListLoading } = useRequest(
      async () => {
        const res = await getPlatformBankInfos({})
        return res?.data?.records?.filter((item) => item.status === 0) || []
      },
      {
        ready: type === 'bindBankCard',
      }
    )
    // 获取虚拟币协议列表
    const { data: cryptoProtocolList, loading: cryptoProtocolLoading } =
      useRequest(
        async () => {
          const res = await getUSDTProtocols({})
          return res?.data || []
        },
        {
          ready: type === 'bindUSDT',
        }
      )

    const modalVisible = useMemo(() => {
      if (type === 'bindBankCard') {
        return visiable && !!bankList
      }
      if (type === 'bindUSDT') {
        return visiable && !!cryptoProtocolList
      }
    }, [type, visiable, bankList, cryptoProtocolList])

    const bankId = Form.useWatch('bankId', form)
    const code = Form.useWatch('code', form)

    // 卡号限制
    const limitBankLength = useMemo(() => {
      const bank = bankList?.find((item) => item.bankId === bankId)
      return [bank?.min, bank?.max]
    }, [bankId, bankList])

    const handleClickNext = async () => {
      if (current === 1) {
        await form.validate()
      }
      setCurrent(current + 1)
    }

    const bind = async () => {
      await form.validate()
      if (type === 'bindBankCard') {
        const values = form.getFieldsValue() as IAddBankCardRequest
        const name = values.name || cardHolder
        await addBankCard({ ...values, name })
        // 重新获取用户信息
        const fetchedUserInfo = await fetchUserInfo()
        const reallyName = fetchedUserInfo?.data?.reallyName
        localCache.setCache('user', {
          ...localCache.getCache('user'),
          reallyName,
        })
      } else {
        const values = form.getFieldsValue() as IaddCryptoAddressRequest
        await addCryptoAddress(values)
      }
      onCancelModal()
      onfresh(type === 'bindBankCard' ? 'bank' : 'usdt')
    }

    function renderContent(step) {
      return (
        <div className={styles['step-content']}>
          {
            <div
              style={{
                display: step === 1 || step === 2 ? 'block' : 'none',
              }}
            >
              {type === 'bindBankCard' && (
                <div className={styles['warning']}>
                  {t['profile.payment.transaciton.warning']}
                </div>
              )}
              {cardHolder && (
                <div>
                  {t['settings.home.hello']}：{cardHolder}
                </div>
              )}
              <Form
                autoComplete="off"
                layout="vertical"
                form={form}
                disabled={step === 2}
                className={styles['form']}
              >
                {type === 'bindBankCard' ? (
                  /* 绑定银行卡 */
                  <>
                    {!cardHolder && (
                      <FormItem
                        field="name"
                        tooltip={
                          <div>t['profile.payment.placeholder.signature'] </div>
                        }
                        required
                        rules={[
                          {
                            type: 'string',
                            required: true,
                            // match: /^[A-Za-z\u00C0-\u1EF9\s]*$/,
                            match: /^[\u4E00-\u9FA5\uF900-\uFA2D]+$/,
                            message: t['profile.payment.placeholder.signature'],
                          },
                        ]}
                      >
                        <Input
                          style={{ width: 270 }}
                          placeholder={
                            t['profile.payment.placeholder.signature']
                          }
                        />
                      </FormItem>
                    )}
                    <FormItem
                      field="bankId"
                      rules={[
                        {
                          required: true,
                          message: t['profile.payment.placeholder.bankId'],
                        },
                      ]}
                    >
                      <Select placeholder={t['profile.payment.pickCards']}>
                        {bankList?.map((option) => (
                          <Option
                            key={option.bankId}
                            value={option.bankId}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 8,
                            }}
                          >
                            <img
                              src={domainFilter(option.bankLogo)}
                              alt=""
                              style={{ width: 30 }}
                            />
                            {option.bankName}
                          </Option>
                        ))}
                      </Select>
                    </FormItem>
                    <Form.Item shouldUpdate noStyle>
                      {(values) => (
                        <FormItem
                          field="cardNo"
                          rules={[
                            {
                              required: true,
                              validator(value, cb) {
                                if (
                                  typeof value === 'undefined' ||
                                  value?.length < limitBankLength?.[0] ||
                                  value?.length > limitBankLength?.[1] ||
                                  /[^0-9]/.test(value)
                                ) {
                                  return cb(
                                    t['wallet.deposit.numberValidateReg']
                                  )
                                }

                                return cb()
                              },
                            },
                          ]}
                        >
                          <Input
                            disabled={!values.bankId || current !== 1}
                            placeholder={
                              t['profile.payment.placeholder.cardNumber']
                            }
                          />
                        </FormItem>
                      )}
                    </Form.Item>
                  </>
                ) : (
                  /* 绑定usdt */
                  <>
                    <FormItem
                      field="address"
                      required
                      rules={[
                        {
                          type: 'string',
                          required: true,
                          message:
                            t['profile.payment.crypto.placeholder.cardNumber'],
                        },
                      ]}
                    >
                      <Input
                        placeholder={
                          t['profile.payment.crypto.placeholder.cardNumber']
                        }
                        onChange={(value) => {
                          // Auto-detect protocol based on address format
                          if (value && cryptoProtocolList?.length) {
                            let detectedProtocol = ''

                            // TRC20 USDT addresses start with 'T' and are 34 characters
                            if (/^T[A-Za-z0-9]{33}$/.test(value)) {
                              detectedProtocol = 'TRC20'
                            }
                            // ERC20 USDT addresses start with '0x' and are 42 characters
                            else if (/^0x[a-fA-F0-9]{40}$/.test(value)) {
                              detectedProtocol = 'ERC20'
                            }

                            // Check if detected protocol exists in the list
                            const protocolExists = cryptoProtocolList.find(
                              (item) => item.protocol === detectedProtocol
                            )

                            if (protocolExists) {
                              form.setFieldValue('protocol', detectedProtocol)
                            } else {
                              form.setFieldValue('protocol', '')
                            }
                          }
                        }}
                      />
                    </FormItem>
                    <FormItem
                      field="protocol"
                      rules={[
                        {
                          required: true,
                          message: t['profile.payment.crypto.tip.protocol'],
                        },
                      ]}
                    >
                      <Select
                        placeholder={
                          t['profile.payment.crypto.placeholder.protocol']
                        }
                      >
                        {cryptoProtocolList?.map((option) => (
                          <Option key={option.protocol} value={option.protocol}>
                            {option.protocol}
                          </Option>
                        ))}
                      </Select>
                    </FormItem>
                    <FormItem
                      field="nickName"
                      rules={[
                        {
                          required: true,
                          message:
                            t['profile.payment.crypto.placeholder.alias'],
                        },
                      ]}
                    >
                      <Input
                        placeholder={
                          t['profile.payment.crypto.placeholder.alias']
                        }
                      />
                    </FormItem>
                  </>
                )}
              </Form>
            </div>
          }

          {current === 3 && (
            <div>
              <Form form={form}>
                <div>
                  {t['profile.payment.transaciton.OTPwarning'].replace(
                    '{phone}',
                    user?.telephone || ''
                  )}
                </div>
                <FormItem field="code" style={{ marginTop: 20 }}>
                  <Input
                    placeholder="验证码"
                    suffix={<OTPButton validateType={type} />}
                  />
                </FormItem>
              </Form>
              <Button onClick={bind} disabled={code === undefined}>
                {t['global.confirm']}
              </Button>
            </div>
          )}

          {current !== 3 && (
            <div className={styles['footer']}>
              <Button
                type="secondary"
                disabled={current <= 1}
                onClick={() => setCurrent(current - 1)}
                style={{ paddingLeft: 8 }}
              >
                <IconLeft />
                {t['profile.payment.transaciton.back']}
              </Button>
              <Button
                disabled={current >= 3}
                onClick={handleClickNext}
                style={{ marginLeft: 20, paddingRight: 8 }}
                type="primary"
              >
                {t['profile.payment.transaciton.next']}
                <IconRight />
              </Button>
            </div>
          )}
        </div>
      )
    }
    return (
      <div>
        <Modal
          visible={modalVisible}
          onCancel={onCancelModal}
          alignCenter={false}
          style={{ width: 600 }}
          footer={null}
          className={styles['bind-modal']}
        >
          <div style={{ padding: '16px 0' }}>
            <Steps
              size="small"
              current={current}
              // style={{ maxWidth: 375, margin: '0 auto' }}
            >
              <Step title={t['profile.payment.transaction.accountDetail']} />
              <Step title={t['profile.payment.transaciton.confirmation']} />
              <Step title={t['profile.payment.transaciton.OTPverification']} />
            </Steps>
          </div>
          <Divider style={{ margin: 0 }} />
          {renderContent(current)}
        </Modal>
      </div>
    )
  }
)

export default BindModal
