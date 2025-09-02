import React, { useEffect, useMemo, useState } from 'react'
import {
  Modal,
  Form,
  Input,
  InputNumber,
  Select,
  Button,
  Space,
  Typography,
  Grid,
  Message,
} from '@arco-design/web-react'
import { getProxyBalance, addRecharged } from '../api'
import { MemberRow } from '../constants'
import { amountFilter } from '@/utils/common'
import dayjs from 'dayjs'

const { Row, Col } = Grid
const Option = Select.Option
const { Text } = Typography

type Props = {
  visible: boolean
  onClose: () => void
  member?: MemberRow | null
}

const ProxyModal: React.FC<Props> = ({ visible, onClose, member }) => {
  const [loading, setLoading] = useState(false)
  const [form] = Form.useForm()
  const [proxyBalance, setProxyBalance] = useState<any>()

  useEffect(() => {
    if (!visible) return
    form.resetFields()
    form.setFieldsValue({
      opType: '1',
      accounts: member?.account ? member.account : undefined,
    })
    ;(async () => {
      setLoading(true)
      try {
        const res = await getProxyBalance()
        setProxyBalance(res?.data)
      } finally {
        setLoading(false)
      }
    })()
  }, [visible, member])

  const headerInfo = useMemo(() => {
    if (!proxyBalance) return null
    return (
      <>
        <div>
          <Text>账号代充余额：</Text>
          <Text>{amountFilter(proxyBalance.balance)}¥</Text>
        </div>
        <div>
          <Text>体验金：</Text>
          <Text>{amountFilter(proxyBalance.trailFee)}¥</Text>
        </div>
        <div>
          <Text>到期时间：</Text>
          <Text>
            {dayjs(proxyBalance.expirationTime).format('YYYY-MM-DD HH-mm-ss')}
          </Text>
        </div>
      </>
    )
  }, [proxyBalance])

  const handleSubmit = async () => {
    const values = await form.validate()
    const accounts = normalizeAccounts(values.account)
    const params = {
      rechargeType: Number(values.opType),
      userNames: accounts,
      amount: values.amount,
      remark: values.remark,
      turnoverMultiple: values.turnoverMultiple,
    }
    if (params.userNames.length === 0) {
      Message.warning('请输入至少一个会员账号')
      return
    }

    setLoading(true)
    try {
      await addRecharged(params)
      Message.success('提交成功')
      onClose()
    } catch (e) {
      Message.error('提交失败')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal
      visible={visible}
      onCancel={onClose}
      title="代充"
      style={{ width: 640 }}
      footer={
        <Space>
          <Button onClick={onClose}>取消</Button>
          <Button type="primary" loading={loading} onClick={handleSubmit}>
            确认
          </Button>
        </Space>
      }
      maskClosable={false}
    >
      {headerInfo}

      <Form
        form={form}
        layout="vertical"
        initialValues={{ opType: '1' }}
        wrapperCol={{ span: 24 }}
      >
        <Form.Item label="操作类型" field="opType" rules={[{ required: true }]}>
          <Select placeholder="请选择">
            <Option value="1">代充</Option>
            <Option value="2">体验金</Option>
          </Select>
        </Form.Item>

        <Form.Item
          label="会员账号"
          field="account"
          rules={[{ required: true, message: '请输入会员账号' }]}
          extra="可批量输入，多个账号以逗号、空格或换行分隔"
        >
          <Input.TextArea
            placeholder="请输入会员账号，可批量输入：多个会员请以逗号、空格、或换行分隔"
            autoSize={{ minRows: 3, maxRows: 6 }}
          />
        </Form.Item>

        <Form.Item
          label="代充金额"
          field="amount"
          rules={[
            { required: true, message: '请输入代充金额' },
            {
              validator: (value, cb) => {
                const v = Number(value)
                if (!Number.isFinite(v) || v <= 0) return cb('金额需为正数')
                cb()
              },
            },
          ]}
        >
          <InputNumber
            placeholder="仅支持输入数字"
            min={1}
            precision={0}
            style={{ width: '100%' }}
          />
        </Form.Item>

        <Form.Item
          label="流水"
          field="turnoverMultiple"
          tooltip="可选，整数或小数；示例：10"
        >
          <InputNumber
            placeholder="例如 10"
            min={0}
            style={{ width: '100%' }}
          />
        </Form.Item>

        <Form.Item
          label="备注信息"
          field="remark"
          rules={[{ maxLength: 20, message: '最多 20 个字' }]}
        >
          <Input.TextArea
            placeholder="最多 20 个字"
            autoSize={{ minRows: 2, maxRows: 4 }}
          />
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default ProxyModal

function normalizeAccounts(raw?: string): string[] {
  if (!raw) return []
  return raw
    .split(/[\s,，\n\r]+/g)
    .map((s) => s.trim())
    .filter(Boolean)
}
