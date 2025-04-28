import React from 'react'
import useLocale from '@/utils/useLocale'
import locale from '.././locale'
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
import {
  AffiliateDataDetailListSearchProps,
  defaultRangePickerValue,
  getTimeType,
} from './constants'

const Col = Grid.Col
const Row = Grid.Row
const FormItem = Form.Item

function SearchForm({
  onSubmit,
}: {
  onSubmit: React.Dispatch<AffiliateDataDetailListSearchProps>
}) {
  const t = useLocale(locale)
  const [form] = useForm()

  const handleSubmit = () => {
    const values = form.getFieldsValue() as {
      timeType: number
      memberName: string
      rangePicker: string[]
    }
    if (values.rangePicker) {
      const searchParam: AffiliateDataDetailListSearchProps = {
        timeType: values.timeType,
        memberUserName: values.memberName,
        beginTime: Number(dayjs(values.rangePicker[0]).startOf('d').valueOf()),
        endTime: Number(dayjs(values.rangePicker[1]).endOf('d').valueOf()),
        statisticBeginDate: Number(
          dayjs(values.rangePicker[0]).format('YYYYMMDD')
        ),
        statisticEndDate: Number(
          dayjs(values.rangePicker[1]).format('YYYYMMDD')
        ),
      }

      console.log(searchParam)
      onSubmit(searchParam)
    }
  }

  const handleReset = () => {
    form.resetFields()
    onSubmit({
      beginTime: defaultRangePickerValue[0],
      endTime: defaultRangePickerValue[1],
      statisticBeginDate: Number(
        dayjs(defaultRangePickerValue[0]).format('YYYYMMDD')
      ),
      statisticEndDate: Number(
        dayjs(defaultRangePickerValue[1]).format('YYYYMMDD')
      ),
      memberUserName: '',
      timeType: 1,
    })
  }

  return (
    <div style={{ width: '100%' }}>
      <Form
        form={form}
        style={{ width: '100%' }}
        initialValues={{
          agentLevel: 0,
          timeType: 1,
          rangePicker: defaultRangePickerValue,
        }}
      >
        <Row gutter={10}>
          <Col span={21}>
            <Row>
              <Col span={4}>
                <FormItem field="timeType">
                  <Select
                    style={{ width: 120 }}
                    options={getTimeType(t)}
                  ></Select>
                </FormItem>
              </Col>
              <Col span={7}>
                <FormItem field="rangePicker">
                  <DatePicker.RangePicker
                    style={{ width: 280, marginBottom: 24, marginRight: 24 }}
                    disabledDate={(date) => dayjs(date).isAfter(dayjs())}
                  />
                </FormItem>
              </Col>
              <Col span={6}>
                <FormItem
                  label={t['affiliateData.columns.memberAccount']}
                  field="memberName"
                  style={{ width: 400 }}
                >
                  <Input style={{ width: 200 }} allowClear />
                </FormItem>
              </Col>
            </Row>
          </Col>
          <Col span={3}>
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
