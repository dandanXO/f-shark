import React, { memo, useMemo, useState } from 'react'
import {
  Form,
  Input,
  Button,
  Radio,
  Space,
  InputNumber,
  Spin,
} from '@arco-design/web-react'
import FormItem from '@arco-design/web-react/es/Form/form-item'

import useForm from '@arco-design/web-react/es/Form/useForm'

import useLocale from '@/utils/useLocale'
import './style.module.less'
import { useRequest } from 'ahooks'
import {
  depositSubmitInside,
  depositSubmitOutside,
  getDepositInfos,
} from '../api'
import { domainFilter } from '@/utils/domain'
import { amountFilter } from '@/utils/common'
import { flatten, max, min, maxBy } from 'lodash-es'
import locale from '../locale'
import StepHeading from '@/components/StepHeading'
import QuickAmounts from '../components/QuickAmounts'

export interface Props {
  /* 刷新rechargeInfo */
  onFormSubmit: () => Promise<void>
}

const RechargeForm = memo(({ onFormSubmit }: Props) => {
  const [form] = useForm()
  const t = useLocale(locale)

  const amount = Form.useWatch('amount', form)

  const [currentPaymentId, setCurrentPaymentId] = useState()

  // 获取充值配置
  const { data: rechargeData, loading: rechargeDataLoading } = useRequest(
    async () => {
      const res = await getDepositInfos()
      setCurrentPaymentId(res?.data?.paymentInfos?.[0]?.paymentId as any)
      return res?.data
    }
  )

  const activePay = useMemo(() => {
    return (
      rechargeData?.paymentInfos.find(
        (item) => item.paymentId === currentPaymentId
      ) || {}
    )
  }, [currentPaymentId, rechargeData?.paymentInfos])

  const merchantList = useMemo(() => {
    return activePay?.merchantList || []
  }, [activePay?.merchantList])

  const limitAmount = useMemo(() => {
    const arr = flatten(
      merchantList?.map((v) => [v.minAmount as number, v.maxAmount as number])
    )
    return [min(arr), max(arr)]
  }, [merchantList])

  const quickAmount = useMemo(() => {
    return activePay?.recommendAmount || []
  }, [activePay?.recommendAmount])

  const quickCoin = useMemo(() => {
    return activePay?.coin || ''
  }, [activePay?.coin])

  const activeChannel = useMemo(() => {
    if (merchantList?.length) {
      const filterArr = merchantList.filter(
        (v) => +amount >= (v.minAmount ?? 0) && +amount <= (v.maxAmount ?? 0)
      )
      return maxBy(filterArr, (o) => o.cyclePriority)
    }
  }, [amount, merchantList])

  const onSubmit = async () => {
    await form.validate()
    const { rechargeAppId, needName, innerPay = false } = activeChannel

    let params = {
      rechargeAppId: rechargeAppId,
      paymentId: activePay.paymentId,
      amount: +amount,
      agentWallet: true,
    }
    if (needName) {
      const name = form.getFieldValue('name')
      params = Object.assign({}, params, {
        name,
      })
    }
    if (innerPay) {
      // 跳转到内部支付
      await depositSubmitInside(params)
    } else {
      // 跳转到外部支付
      const { data } = await depositSubmitOutside(params)
      const newWindow = window.open('_blank') as Window
      if (data?.redirectUrl) {
        newWindow.location.href = data?.redirectUrl
      } else {
        newWindow.document.write(data?.html)
      }
    }
    await onFormSubmit()
  }

  const handlePaymentChange = async (val) => {
    setCurrentPaymentId(val)
    await form.validate()
  }

  const handleQuickAmountClick = (amount) => {
    form.setFieldsValue({ amount })
  }

  return (
    <Spin loading={rechargeDataLoading} style={{ display: 'block' }}>
      {currentPaymentId && (
        <>
          <Form form={form}>
            <StepHeading index={1} text={t['wallet.step1.title.up']} />
            <FormItem field="paymentId" initialValue={currentPaymentId}>
              <Radio.Group
                name="card-radio-group"
                onChange={handlePaymentChange}
              >
                {rechargeData?.paymentInfos.map((item) => {
                  return (
                    <Radio key={item.paymentId} value={item.paymentId}>
                      {({ checked }) => {
                        return (
                          <Space
                            align="start"
                            className={`custom-radio-card ${
                              checked ? 'custom-radio-card-checked' : ''
                            }`}
                          >
                            <div>
                              <img
                                src={domainFilter(item.paymentLogo)}
                                alt=""
                              />
                              <div>{item.paymentName}</div>
                            </div>
                          </Space>
                        )
                      }}
                    </Radio>
                  )
                })}
              </Radio.Group>
            </FormItem>
            <StepHeading index={2} text={t['wallet.step2.title.up']} />
            <FormItem
              field="amount"
              rules={[
                {
                  required: true,
                  validator(value, cb) {
                    if (
                      typeof value === 'undefined' ||
                      value < limitAmount?.[0] ||
                      value > limitAmount?.[1]
                    ) {
                      return cb(
                        t['wallet.amountInput.limit']
                          .replace(
                            '{minAmount}',
                            amountFilter(limitAmount?.[0])
                          )
                          .replace(
                            '{maxAmount}',
                            amountFilter(limitAmount?.[1])
                          )
                          .replace('{coin}', quickCoin)
                      )
                    }

                    return cb()
                  },
                },
              ]}
            >
              <InputNumber
                suffix={
                  <span>
                    {t['wallet.amountInput.limit']
                      .replace('{minAmount}', amountFilter(limitAmount?.[0]))
                      .replace('{maxAmount}', amountFilter(limitAmount?.[1]))
                      .replace('{coin}', quickCoin)}
                  </span>
                }
              />
            </FormItem>
            <QuickAmounts
              amounts={quickAmount}
              amount={amount}
              coin={quickCoin}
              onChange={(amount) => handleQuickAmountClick(amount)}
            />
            <Form.Item noStyle shouldUpdate>
              {(values) => {
                return values.amount && activeChannel?.needName ? (
                  <>
                    <StepHeading index={3} text={t['wallet.step3.tip.name']} />
                    <Form.Item
                      field="name"
                      key="name"
                      rules={[
                        {
                          required: true,
                          message: t['wallet.nameInput.required'],
                        },
                      ]}
                    >
                      <Input />
                    </Form.Item>
                  </>
                ) : null
              }}
            </Form.Item>{' '}
            <Button
              type="primary"
              onClick={onSubmit}
              style={{ margin: '0 auto' }}
            >
              {t['global.confirm']}
            </Button>
          </Form>
        </>
      )}
    </Spin>
  )
})

export default RechargeForm
