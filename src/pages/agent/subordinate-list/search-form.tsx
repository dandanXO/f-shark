import {
  Button,
  DatePicker,
  Form,
  Grid,
  Input,
  Select,
} from '@arco-design/web-react'
import React from 'react'
import { useState } from 'react'
import styles from './styles/index.module.less'
import useForm from '@arco-design/web-react/es/Form/useForm'
import useLocale from '@/utils/useLocale'
import locale from './locale'
import { allOptions, agentTypeOptions, defaultdataTimePeriodValue } from './constants'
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

const initialFields = {
  date: defaultdataTimePeriodValue,
}

const getAgentTypeOptions = (t) => {
  return [
    ...allOptions(t),
    ...agentTypeOptions(t)
  ]
}

function SearchForm({ onSubmit, addAgent }: searchFormProps) {
  const t = useLocale(locale)
  const [form] = useForm()
 
  const handleSubmit = () => {
    const values = form.getFieldsValue() as {
      agentType: number
      agentUserName: string
      date?: string
    }

    const searchParam = {
      type: 1,
      searchType: 1,
      agentUserName: values.agentUserName,
    }

    if (!isUndefined(values.date)) {
      searchParam['beginDate'] = Number(dayjs(values.date[0]).format('YYYYMMDD'))
      searchParam['endDate'] = Number(dayjs(values.date[1]).format('YYYYMMDD'))
    } else {
      searchParam['beginDate'] = Number(dayjs().subtract(3, 'month').format('YYYYMMDD'))
      searchParam['endDate'] = Number(dayjs().format('YYYYMMDD'))
    }

    if (!isUndefined(values.agentType) && values.agentType !== -1) {
      searchParam['agentType'] = values.agentType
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
        initialValues={initialFields}
        className={styles['form']}
        wrapperCol={{ span: 24 }}
      >
        <div>
          <FormItem
            label={t['subordinateList.columns.affiliateAccount'] + ':'}
            field="agentUserName"
          >
            <Input allowClear/>
          </FormItem>
        </div>
        <div>
          <FormItem
            label={t['subordinateList.columns.agentType'] + ':'}
            field="agentType"
          >
             <Select
              allowClear
              style={{ width: 140 }}
              options={getAgentTypeOptions(t)}
            ></Select>
          </FormItem>
        </div>
        <div>
          <FormItem
            label={t['subordinateList.columns.dataTimePeriod'] + ':'}
            field={'date'}
            getValueFromEvent={(current) => {
              return current
            }}
          >
            <DatePicker.RangePicker
              mode={'date'}
              allowClear
              style={{ width: 280, marginBottom: 24, marginRight: 24 }}
              disabledDate={(current) => current.isAfter(dayjs())}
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
          {/* <Col span={12}>
            <Button onClick={handleReset}>{t['subordinateList.reset']}</Button>
          </Col> */}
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
