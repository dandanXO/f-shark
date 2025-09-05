import React, { useState } from 'react'
import {
  Modal,
  Form,
  Input,
  Message,
  Grid,
  Button,
  Select,
} from '@arco-design/web-react'
import { getBalance, addRecharged, getFeeInfo } from './api'
import { useRequest } from 'ahooks'
import useLocale from '@/utils/useLocale'
import dayjs from '@/utils/timeZone'
import locale from './locale'

const FormItem = Form.Item
const Col = Grid.Col
const Row = Grid.Row
const TextArea = Input.TextArea

export function RechargeModal({
  visible,
  setVisible,
  userName,
}: {
  visible: boolean
  setVisible: React.Dispatch<React.SetStateAction<boolean>>
  userName?: string
}) {
  const t = useLocale(locale)
  const [doubleCheckModal, setDoubleCheckModal] = useState(false)
  const [afterCenterBalance, setAfterCenterBalance] = useState(0)
  // 体验金金额
  const [trialFee, setTrialFee] = useState(0)
  const [betType, setBetType] = useState(1)
  const [form] = Form.useForm()
  const { data: balance } = useRequest(() => getBalance(), {
    manual: false,
  })
  const { data: feeInfo } = useRequest(() => getFeeInfo(), {
    manual: false,
  })
  const checkInputValue = (value: string) => {
    form.setFieldValue('amount', value.replace(/^(0+)|[^\d]+/g, ''))
  }
  const type_options = (t: { [key: string]: string }) => {
    return [
      {
        label: t['recharge.placeholder.proxyWallet'],
        value: 1,
      },
      {
        label: t['recharge.placeholder.experience'],
        value: 2,
      },
    ]
  }
  const handleConfirm = async () => {
    const values = form.getFieldsValue() as {
      userNames: string
      amount: number
      turnoverMultiple: number
      remark: string
      rechargeType: number
    }

    const data = await addRecharged({
      remark: values?.remark,
      userNames: values?.userNames.split(';'),
      turnoverMultiple: values?.turnoverMultiple,
      amount: values?.amount,
      // rechargeType: values?.rechargeType,
      rechargeType: 1, // 先默认都走代理钱包
    })
    if (data.code === 0) {
      setVisible(false)
      setDoubleCheckModal(false)
      form.resetFields()
      Message.success(t['menu.members.succeed'])
      window.location.reload()
    }
  }
  const checkInputData = async () => {
    const values = form.getFieldsValue() as {
      userNames: string
      amount: number
      turnoverMultiple: number
      remark: string
    }
    // 判断体验金时间是否过期
    if (betType === 2 && feeInfo?.data?.expirationTime < new Date().getTime()) {
      Message.warning(t['recharge.placeholder.experienceGoldIsInvalid'])
      return
    }
    if (!values.userNames) Message.warning(t['menu.members.memberAccountEmpty'])
    else if (!values.amount) Message.warning(t['menu.members.topUpAmountEmpty'])
    else if (!feeInfo?.data?.balance && betType === 2) {
      Message.warning(t['menu.members.experienceGoldBalance'])
      return
    } else if (!values.turnoverMultiple)
      Message.warning(t['menu.members.turnoverEmpty'])
    else if (values.remark?.length > 20)
      Message.warning(t['menu.members.remarkExceeded20Characters'])
    else {
      const userNames = form.getFieldValue('userNames').split(';')
      const afterBalance =
        balance?.data.balance - values.amount * userNames.length
      const afteTrialFee =
        feeInfo?.data?.balance - values.amount * userNames.length

      setTrialFee(afteTrialFee)
      if (betType === 2 && afteTrialFee < 0) {
        Message.warning(t['recharge.tip.trailFee.notEnough'])
        return
      } else {
        setTrialFee(afteTrialFee)
      }
      if (betType === 1 && afterBalance < 0)
        Message.warning(t['menu.members.rechargeBalanceInsufficient'])
      else {
        setAfterCenterBalance(afterBalance)

        setDoubleCheckModal(true)
        // const data = await checkDirectSubs({ subNames: userNames })
        // if (data.data.length == 0) setDoubleCheckModal(true)
        // else {
        //   Message.warning(
        //     `${t['menu.members.memberAccountIsWrong']}: ${data.data}`
        //   )
        // }
      }
    }
  }
  let userNameArea = (
    <FormItem
      rules={[{ required: true }]}
      label={t['menu.members.memberAccount']}
      labelAlign="left"
    >
      <Input type="textarea" disabled={true} defaultValue={userName} />
    </FormItem>
  )
  if (userName === undefined) {
    userNameArea = (
      <FormItem
        rules={[{ required: true }]}
        label={t['menu.members.memberAccount']}
        labelAlign="left"
        field="userNames"
      >
        <Input type="textarea" disabled={true} defaultValue={userName} />
      </FormItem>
    )
  }
  return (
    <>
      <Modal
        title={t['menu.members.memberCharge']}
        visible={visible}
        style={{ width: 640 }}
        onOk={() => {
          checkInputData()
        }}
        onCancel={() => {
          form.resetFields()
          setVisible(false)
        }}
      >
        <Col>
          <Button type="text" disabled={true}>{`${
            t['menu.members.balanceTopup']
          }: ${balance?.data.balance ?? 0} ${balance?.data.coin}`}</Button>
        </Col>
        {/* <Col style={{ marginLeft: 16 }}>
          <span>
            {t['recharge.placeholder.experience']}:{' '}
            {feeInfo?.data?.balance ?? 0} {feeInfo?.data?.coin}
          </span>
          <span style={{ marginLeft: 20 }}>
            {t['recharge.placeholder.experienceGoldFailureTime']}:{' '}
            {dayjs(feeInfo?.data?.expirationTime).format('YYYY-MM-DD HH:mm:ss')}
          </span>
        </Col> */}
        <Form form={form} style={{ width: 600 }}>
          {/* <FormItem
            rules={[{ required: true, message: t['recharge.tip.type'] }]}
            label={t['recharge.placeholder.type']}
            labelAlign="left"
            field="rechargeType"
            initialValue={1}
          >
            <Select
              placeholder={t['recharge.placeholder.type']}
              options={type_options(t)}
              allowClear
              style={{ width: '170px' }}
              onChange={(value) => {
                setBetType(value)
              }}
            ></Select>
          </FormItem> */}

          <FormItem
            rules={[{ required: true, message: t['recharge.tip.userNames'] }]}
            label={t['menu.members.memberAccount']}
            labelAlign="left"
            field="userNames"
            initialValue={userName}
          >
            <TextArea
              disabled={userName === undefined ? false : true}
              placeholder={t['recharge.placeholder.userNames']}
              autoSize
            />
          </FormItem>
          <FormItem
            rules={[{ required: true, message: t['recharge.tip.amount'] }]}
            label={t['menu.detail.alternativeAmount']}
            labelAlign="left"
            field="amount"
          >
            <Input
              type="textarea"
              onChange={checkInputValue}
              placeholder={t['recharge.placeholder.amount']}
            />
          </FormItem>
          <FormItem
            rules={[
              { required: true, message: t['recharge.tip.flowingWater'] },
            ]}
            label={t['menu.members.flowingWater']}
            labelAlign="left"
            field="turnoverMultiple"
            initialValue={1}
          >
            <Input type="textarea" />
          </FormItem>
          <FormItem
            label={t['menu.members.remark']}
            labelAlign="left"
            field="remark"
          >
            <TextArea placeholder={t['recharge.placeholder.remark']} autoSize />
          </FormItem>
        </Form>
      </Modal>
      {doubleCheckModal && (
        <Modal
          title={
            betType === 1
              ? t['menu.members.topUpConfirmation']
              : t['recharge.placeholder.memberExperience']
          }
          visible={doubleCheckModal}
          onOk={() => handleConfirm()}
          onCancel={() => setDoubleCheckModal(false)}
        >
          <Row gutter={24}>
            <Col span={12}>
              <div>{t['menu.members.memberAccount']}:</div>
            </Col>
            <Col span={6} style={{ textAlign: 'right' }}>
              <div>
                {form
                  .getFieldValue('userNames')
                  ?.split(';')
                  ?.map((item) => (
                    <div>{item}</div>
                  ))}
              </div>
            </Col>
          </Row>
          <Row gutter={24}>
            <Col span={12}>
              <div>
                {' '}
                {betType === 1
                  ? t['menu.detail.alternativeAmount']
                  : t['recharge.placeholder.experienceGoldAmount']}
                :
              </div>
            </Col>
            <Col span={6} style={{ textAlign: 'right' }}>
              {betType === 1
                ? form.getFieldValue('amount')
                : feeInfo?.data?.balance ?? 0}
            </Col>
          </Row>
          <Row gutter={24}>
            <Col span={12}>
              <div>
                {' '}
                {betType === 1
                  ? t['menu.members.balanceBeforeTopup']
                  : t['recharge.placeholder.beforeExperiencing']}
                :
              </div>
            </Col>
            <Col span={6} style={{ textAlign: 'right' }}>
              {betType === 1
                ? balance?.data.balance ?? 0
                : feeInfo?.data?.balance ?? 0}
            </Col>
          </Row>
          <Row gutter={24}>
            <Col span={12}>
              <div>
                {betType === 1
                  ? t['menu.members.balanceAfterTopup']
                  : t['recharge.placeholder.afterTheExperience']}
                :
              </div>
            </Col>
            <Col span={6} style={{ textAlign: 'right' }}>
              <div>{betType === 1 ? afterCenterBalance : trialFee}</div>
            </Col>
          </Row>
        </Modal>
      )}
    </>
  )
}
export default RechargeModal
