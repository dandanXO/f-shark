import React from 'react'
import useLocale from '@/utils/useLocale'
import locale from './locale'
import { useState } from 'react'
import useForm from '@arco-design/web-react/es/Form/useForm'
import {
  Button,
  DatePicker,
  Form,
  Grid,
  Input,
  Select,
} from '@arco-design/web-react'
import dayjs from '@/utils/timeZone'
import { isUndefined } from 'lodash'
import {
  AffiliateDataListSearchProps,
  agentUserTypeOptions,
  dateTypeOptions,
} from './constants'
// import { createAgentPermission } from '@/utils/permission'

const Col = Grid.Col
const Row = Grid.Row
const FormItem = Form.Item
const initialFields = {
  date: [
    dayjs().subtract(9, 'days').startOf('d').format('YYYY-MM-DD'),
    dayjs().endOf('d').format('YYYY-MM-DD'),
  ],
  week: [
    dayjs(undefined, 'gggg-wo').subtract(9, 'week'),
    dayjs(undefined, 'gggg-wo'),
  ],
  month: [
    dayjs().subtract(2, 'month').format('YYYY-MM'),
    dayjs().format('YYYY-MM'),
  ],
  agentLevel: 0,
  agentUserType: 1,
  dateType: 3,
}

function SearchForm({
  onSubmit,
}: {
  onSubmit: React.Dispatch<AffiliateDataListSearchProps>
}) {
  const t = useLocale(locale)
  const [form] = useForm()
  const [rangePickerMode, setRangePickerMode] = useState<
    'date' | 'week' | 'month'
  >('month')

  const handleSubmit = () => {
    const values = form.getFieldsValue() as {
      dateType: number
      agentLevel: number
      agentUserType: number
      agentUserName: string
      month?: string
      week?: string
      date?: string
    }

    const searchParam: AffiliateDataListSearchProps = {
      beginDate: Number(
        dayjs()
          .subtract(9, 'days')
          .startOf('d')
          .format('YYYY-MM-DD')
          .replace(/[-]/g, '')
      ),
      endDate: Number(
        dayjs().endOf('d').format('YYYY-MM-DD').replace(/[-]/g, '')
      ),
      type: values.dateType,
      agentUserName: values.agentUserName,
    }
    if (values.agentUserName) searchParam.searchType = values.agentUserType
    if (values.agentLevel) searchParam.agentLevel = values.agentLevel

    if (!isUndefined(values.date) && values.dateType === 1) {
      searchParam['beginDate'] = Number(values.date[0].replace(/[-]/g, ''))
      searchParam['endDate'] = Number(values.date[1].replace(/[-]/g, ''))
    }

    if (!isUndefined(values.week) && values.dateType === 2) {
      // 使用 'gggg-wo' 格式的字符串创建两个 dayjs 对象
      const week = [
        dayjs(values.week[0], 'gggg-wo'),
        dayjs(values.week[1], 'gggg-wo'),
      ]
      // 从 dayjs 对象中获取年份和 ISO 8601 标准的周数，然后将它们组合成一个新的字符串
      const isoWeek = [
        `${week[0].format('gggg')}-${week[0]
          .isoWeek()
          ?.toString()
          .padStart(2, '0')}`,
        `${week[1].format('gggg')}-${week[1]
          .isoWeek()
          ?.toString()
          .padStart(2, '0')}`,
      ]

      // 将 isoWeek 中的非数字字符替换为空，然后转换为数字，设置为 searchParam['beginDate']
      searchParam['beginDate'] = Number(isoWeek[0].replace(/\D/g, ''))
      // 将 isoWeek 中的非数字字符替换为空，然后转换为数字，设置为 searchParam['endDate']
      searchParam['endDate'] = Number(isoWeek[1].replace(/\D/g, ''))
    }

    if (!isUndefined(values.month) && values.dateType === 3) {
      searchParam['beginDate'] = Number(values.month[0].replace(/[-]/g, ''))
      searchParam['endDate'] = Number(values.month[1].replace(/[-]/g, ''))
    }
    onSubmit(searchParam)
  }

  const handleReset = () => {
    form.resetFields()
    setRangePickerMode('month')
    onSubmit({
      beginDate: Number(
        dayjs().subtract(2, 'month').format('YYYY-MM').replace(/[-]/g, '')
      ),
      endDate: Number(dayjs().format('YYYY-MM').replace(/[-]/g, '')),
      type: 3,
    })
  }

  const handleRangePickerMode = () => {
    const value = form.getFieldValue('dateType')
    if (value === 1) setRangePickerMode('date')
    else if (value === 2) setRangePickerMode('week')
    else if (value === 3) setRangePickerMode('month')
  }

  return (
    <div style={{ width: '100%' }}>
      <Form form={form} style={{ width: '100%' }} initialValues={initialFields}>
        <Row gutter={10}>
          <Col span={3}>
            <FormItem field="dateType">
              <Select
                style={{ width: 180 }}
                defaultValue={t['affiliateData.search.byMonth']}
                options={dateTypeOptions(t)}
                onChange={handleRangePickerMode}
              ></Select>
            </FormItem>
          </Col>
          <Col span={12}>
            <FormItem
              field={rangePickerMode}
              getValueFromEvent={(current, currentDetail) => {
                if (rangePickerMode === 'week') return currentDetail
                else return current
              }}
            >
              <DatePicker.RangePicker
                mode={rangePickerMode}
                allowClear={false}
                style={{ width: 280, marginBottom: 24, marginRight: 24 }}
                disabledDate={(current) => current.isAfter(dayjs())}
              />
            </FormItem>
          </Col>
        </Row>
        <Row gutter={10}>
          <Col span={16}>
            <Row>
              {/* <Col span={6}>
                <FormItem
                  label={t['affiliateData.columns.hierarchy']}
                  field="agentLevel"
                >
                  <Select
                    style={{ minWidth: 180, maxWidth: 200 }}
                    options={agentLevelOptions(t)}
                  ></Select>
                </FormItem>
              </Col> */}

              <Col span={3}>
                <FormItem field="agentUserType">
                  <Select
                    style={{ minWidth: 180, maxWidth: 180 }}
                    options={agentUserTypeOptions(t)}
                  ></Select>
                </FormItem>
              </Col>
              <Col span={1}>
                <FormItem field="agentUserName">
                  <Input
                    style={{ minWidth: 180, maxWidth: 180, marginLeft: 20 }}
                    allowClear
                  />
                </FormItem>
              </Col>
            </Row>
          </Col>
          <Col span={8}>
            <Row justify="end">
              <Button
                style={{ marginRight: 15 }}
                type="primary"
                onClick={handleSubmit}
              >
                {t['affiliateData.search']}
              </Button>
              <Button onClick={handleReset}>{t['affiliateData.reset']}</Button>
            </Row>
          </Col>
        </Row>
      </Form>
    </div>
  )
}

export default SearchForm
