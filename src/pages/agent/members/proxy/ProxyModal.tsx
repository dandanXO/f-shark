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
import {
  MemberRow,
  ProxyOperationType,
  ProxySubmitPayload,
  ProxyQuota,
} from '../constants'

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
          <Text strong>
            {quota.balance.toLocaleString()} {quota.currency}
          </Text>
        </Col>
        <Col span={8}>
          <Text>额度金：</Text>
          <Text strong>
            {quota.credit.toLocaleString()} {quota.currency}
          </Text>
        </Col>
        <Col span={8}>
          <Text>逾期時間：</Text>
          <Text strong>{quota.expireAt}</Text>
        </Col>
      </Row>
    )
  }, [quota])

  const handleSubmit = async () => {
    const values = await form.validate()
    const payload: ProxySubmitPayload = {
      opType: values.opType as ProxyOperationType,
      accounts: normalizeAccounts(values.accounts),
      amount: Number(values.amount),
      fee: values.fee ? Number(values.fee) : 0,
      remark: values.remark?.trim(),
    }

    if (payload.accounts.length === 0) {
      Message.warning('請輸入至少一個會員帳號')
      return
    }

    setLoading(true)
    try {
      await submitProxyOperation(payload)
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
        initialValues={{ opType: '代充' }}
        wrapperCol={{ span: 24 }}
      >
        <Form.Item label="操作類型" field="opType" rules={[{ required: true }]}>
          <Select placeholder="請選擇">
            <Option value="代充">代充</Option>
            {/* 未來若還有「提款」、「調帳」等再加 */}
          </Select>
        </Form.Item>

        <Form.Item
          label="會員帳號"
          field="accounts"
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
            suffix={quota?.currency}
          />
        </Form.Item>

        <Form.Item
          label="手續費"
          field="fee"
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
