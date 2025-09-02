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
import { fetchProxyQuota, submitProxyOperation } from '../api/fetchers'
import { getProxyBalance, addRecharged } from '../api'
import {
  MemberRow,
  ProxyOperationType,
  ProxySubmitPayload,
  ProxyQuota,
} from '../constants'
import { setTimeDisplay } from '@/utils/setTimeDisplay'
import { amountFilter } from '@/utils/common'

const { Row, Col } = Grid
const Option = Select.Option
const { Text } = Typography

type Props = {
  visible: boolean
  onClose: () => void
  member?: MemberRow | null // 單會員時可帶入預設帳號
}

const ProxyModal: React.FC<Props> = ({ visible, onClose, member }) => {
  const [loading, setLoading] = useState(false)
  const [quota, setQuota] = useState<ProxyQuota | null>(null)
  const [form] = Form.useForm()
  const [proxyBalance, setProxyBalance] = useState()

  // 預設帶入會員帳號
  useEffect(() => {
    if (!visible) return
    form.resetFields()
    form.setFieldsValue({
      opType: '代充',
      accounts: member?.account ? member.account : undefined,
    })
    ;(async () => {
      setLoading(true)
      try {
        const res = await getProxyBalance()
        setProxyBalance(res?.data)
        const q = await fetchProxyQuota({ memberId: member?.id })
        setQuota(q)
      } finally {
        setLoading(false)
      }
    })()
  }, [visible, member])

  const headerInfo = useMemo(() => {
    if (!quota) return null
    return (
      <Row gutter={16} style={{ marginBottom: 12 }}>
        <Col span={8}>
          <Text>賬號代充餘額：</Text>
          <Text>{amountFilter(proxyBalance.balance)}¥</Text>
        </Col>
        <Col span={8}>
          <Text>體驗金：</Text>
          <Text>{amountFilter(proxyBalance.trailFee)}¥</Text>
        </Col>
        <Col span={8}>
          <Text>逾期時間：</Text>
          <Text> {setTimeDisplay(proxyBalance.expirationTime)}</Text>
        </Col>
      </Row>
    )
  }, [quota])

  const handleSubmit = async () => {
    const values = await form.validate()
    console.log('handleSubmit', values)
    const params = {
      rechargeType: Number(values.opType),
      userNames: [values.account],
      amount: values.amount,
      remark: values.remark,
      turnoverMultiple: values.turnoverMultiple,
    }
    if (params.userNames.length === 0) {
      Message.warning('請輸入至少一個會員帳號')
      return
    }

    setLoading(true)
    try {
      await addRecharged(params)
      Message.success('提交成功')
      onClose()
    } catch (e) {
      Message.error('提交失敗')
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
            確認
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
        <Form.Item label="操作類型" field="opType" rules={[{ required: true }]}>
          <Select placeholder="請選擇">
            <Option value="1">代充</Option>
            <Option value="2">體驗金</Option>
          </Select>
        </Form.Item>

        <Form.Item
          label="會員帳號"
          field="account"
          rules={[{ required: true, message: '請輸入會員帳號' }]}
          extra="可批量輸入，多個帳號以逗號、空白或換行分隔"
        >
          <Input.TextArea
            placeholder="請輸入會員帳號，可批量輸入：多個會員請以逗號、空白、或換行分隔"
            autoSize={{ minRows: 3, maxRows: 6 }}
          />
        </Form.Item>

        <Form.Item
          label="代充金額"
          field="amount"
          rules={[
            { required: true, message: '請輸入代充金額' },
            {
              validator: (value, cb) => {
                const v = Number(value)
                if (!Number.isFinite(v) || v <= 0) return cb('金額需為正數')
                cb()
              },
            },
          ]}
        >
          <InputNumber
            placeholder="僅支援輸入數字"
            min={1}
            precision={0}
            style={{ width: '100%' }}
          />
        </Form.Item>

        <Form.Item
          label="流水"
          field="turnoverMultiple"
          tooltip="可選，整數或小數；為方便先簡化為金額（不是百分比）"
        >
          <InputNumber
            placeholder="例如 10"
            min={0}
            style={{ width: '100%' }}
          />
        </Form.Item>

        <Form.Item
          label="備註信息"
          field="remark"
          rules={[{ maxLength: 20, message: '最多 20 個字' }]}
        >
          <Input.TextArea
            placeholder="最多 20 個字"
            autoSize={{ minRows: 2, maxRows: 4 }}
          />
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default ProxyModal

/* utils */
function normalizeAccounts(raw?: string): string[] {
  if (!raw) return []
  return raw
    .split(/[\s,，\n\r]+/g)
    .map((s) => s.trim())
    .filter(Boolean)
}
