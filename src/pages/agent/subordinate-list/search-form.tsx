import {
  Button,
  DatePicker,
  Form,
  Grid,
  Input,
  Select,
} from '@arco-design/web-react'
import React from 'react'
import styles from './styles/index.module.less'
import useForm from '@arco-design/web-react/es/Form/useForm'
import { status_option } from './constants'
import useLocale from '@/utils/useLocale'
import locale from './locale'
import { createAgentPermission } from '@/utils/permission'
import { isUndefined } from 'lodash'
import dayjs from '@/utils/timeZone'

interface searchFormProps {
  onSubmit: React.Dispatch<any>
  addAgent: () => void
}
const FormItem = Form.Item
const Col = Grid.Col
const Row = Grid.Row

function SearchForm({ onSubmit, addAgent }: searchFormProps) {
  const t = useLocale(locale)
  const [form] = useForm()
  const handleSubmit = () => {
    const values = form.getFieldsValue()
    const searchParam = {}
    if (!isUndefined(values.rangeDate)) {
      searchParam['registerTimeBegin'] = values.rangeDate[0].valueOf()
      searchParam['registerTimeEnd'] = values.rangeDate[1].valueOf()
    }
    if (values.userName) {
      searchParam['userName'] = values.userName
    }
    if (values.status) {
      searchParam['status'] = values.status
    }
    onSubmit(searchParam)
  }
  const handleReset = () => {
    form.resetFields()
    onSubmit({})
  }
  return (
    <div className={styles['form-wrapper']}>
      <Form
        form={form}
        initialValues={{}}
        className={styles['form']}
        wrapperCol={{ span: 24 }}
      >
        <div>
          <FormItem
            label={t['subordinateList.columns.registrationTime']}
            field="rangeDate"
            getValueFromEvent={(_, current) => {
              return current
            }}
          >
            <DatePicker.RangePicker
              allowClear={false}
              showTime
              timezone="Etc/GMT-7"
            />
          </FormItem>
        </div>
        <div>
          <FormItem
            label={t['subordinateList.columns.affiliateAccount']}
            field="userName"
          >
            <Input />
          </FormItem>
        </div>
        <div>
          <FormItem label={t['subordinateList.columns.status']} field="status">
            <Select
              allowClear
              style={{ width: 120 }}
              options={status_option(t)}
            />
          </FormItem>
        </div>
      </Form>

      <div className={styles['right-button']}>
        <Row gutter={24}>
          <Col span={12}>
            <Button type="primary" onClick={handleSubmit}>
              {t['subordinateList.search']}
            </Button>
          </Col>
          <Col span={12}>
            <Button onClick={handleReset}>{t['subordinateList.reset']}</Button>
          </Col>
        </Row>
        {createAgentPermission() && (
          <Button style={{ marginLeft: 15 }} onClick={addAgent}>
            {t['from.add.agent']}
          </Button>
        )}
      </div>
    </div>
  )
}

export default SearchForm
