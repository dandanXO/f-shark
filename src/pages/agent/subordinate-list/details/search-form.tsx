import React, { useState } from 'react'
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
  Checkbox,
  Divider,
} from '@arco-design/web-react'
import { useRequest } from 'ahooks'
import dayjs from '@/utils/timeZone'
import { isUndefined } from 'lodash'
import {
  AffiliateDataDetailListSearchProps,
  defaultRangePickerValue,
  getTimeType,
  allOptions,
  validMemberOptions,
} from './constants'
import { getVipLevelList } from '@/pages/agent/members/api'
import { IVipLevelList } from '@/pages/agent/members/api/types'

const Col = Grid.Col
const Row = Grid.Row
const FormItem = Form.Item

const initialFields = {
  statisticDate: [
    dayjs().startOf('month').valueOf(),
    dayjs().valueOf(),
  ],
  timeType: 1,
  timePeriod: [
    dayjs().startOf('month').valueOf(),
    dayjs().valueOf(),
  ],
  validMember: -1,
}

function SearchForm({
  onSubmit,
  detail,
}: {
  onSubmit: React.Dispatch<AffiliateDataDetailListSearchProps>
  detail: any
}) {
  const t = useLocale(locale)
  const [form] = useForm()

  const [vipLevelList, setVipLevelList] = useState<any>([])

  useRequest(async () => {
    const { data } = await getVipLevelList()
    data.unshift({ level: 0, levelName: 'V0' })
    setVipLevelList(
      data.map((item: IVipLevelList) => ({
        value: item.level,
        label: item.levelName.replace('V', 'VIP'),
      }))
    )
  })

  const getValidMemberOptions = (t) => {
    return [
      ...allOptions(t),
      ...validMemberOptions(t)
    ]
  }

  const handleSubmit = () => {
    const values = form.getFieldsValue() as {
      statisticDate: string[]
      validMember: number
      vipLevels: number[]
      timeType: number
      timePeriod: string[]
      memberName: string
      fuzzySearch: boolean
    }

    const searchParam = { 
      timeType: values.timeType,
      memberUserName: values.memberName,
      fuzzySearch: values.fuzzySearch,
    }

    if (!isUndefined(values.statisticDate)) {
      searchParam['statisticBeginDate'] = Number(dayjs(values.statisticDate[0]).format('YYYYMMDD').replace(/[-]/g, ''))
      searchParam['statisticEndDate'] = Number(dayjs(values.statisticDate[1]).format('YYYYMMDD').replace(/[-]/g, ''))
    } else {
      searchParam['statisticBeginDate'] = Number(dayjs().subtract(3, 'month').format('YYYYMMDD').replace(/[-]/g, ''))
      searchParam['statisticEndDate'] = Number(dayjs().format('YYYYMMDD').replace(/[-]/g, ''))
    }

    if (!isUndefined(values.validMember) && values.validMember !== -1) {
      searchParam['validMember'] = values.validMember === 1
    }

    if (!isUndefined(values.vipLevels)) {
      searchParam['vipLevels'] = values.vipLevels
    }

    if (!isUndefined(values.timePeriod)) {
      searchParam['beginTime'] = Number(dayjs(values.timePeriod[0]).startOf('d').valueOf())
      searchParam['endTime'] = Number(dayjs(values.timePeriod[1]).endOf('d').valueOf())
    } else {
      searchParam['beginTime'] = Number(dayjs().subtract(3, 'month').valueOf())
      searchParam['endTime'] = Number(dayjs().valueOf())
    }

    console.log(searchParam)
    onSubmit(searchParam)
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
        initialValues={initialFields}
      >
        <Row gutter={10}>
          <Col span={3}>
            <div style={{ marginTop: '6px' }}>{t['subordinateList.columns.affiliateAccount']}: {detail?.agentUserName}</div>
          </Col>
          <Col span={16}>
            <Row 
              gutter={10}
            >
              <Col span={10}>
                <FormItem
                  label={t['subordinateList.columns.dataTimePeriod'] + ':'}
                  field={'statisticDate'}
                  getValueFromEvent={(current) => {
                    return current
                  }}
                  labelCol={{ flex: 'none' }}
                  wrapperCol={{ flex: 1 }} 
                >
                  <DatePicker.RangePicker
                    mode={'date'}
                    allowClear
                    disabledDate={(current) => current.isAfter(dayjs())}
                  />
                </FormItem>
              </Col>
              <Col span={7}>
                <FormItem
                  label={t['subordinateList.detail.columns.validMember'] + ':'}
                  field="validMember"
                  labelCol={{ flex: 'none' }}
                  wrapperCol={{ flex: 1 }} 
                >
                  <Select
                    allowClear
                    options={getValidMemberOptions(t)}
                  ></Select>
                </FormItem>
              </Col>
              <Col span={7}>
                <FormItem
                  label={t['subordinateList.detail.columns.vipLevel'] + ':'}
                  field="vipLevels"
                  labelCol={{ flex: 'none' }}
                  wrapperCol={{ flex: 1 }} 
                >
                  <Select
                    allowClear
                    mode="multiple"
                    options={vipLevelList}
                    maxTagCount={2}
                    style={{ height: 32 }}
                    value={form.getFieldValue('vipLevels') || []}
                    dropdownRender={(menu) => {
                      const val = form.getFieldValue('vipLevels') || [];
                      const allValues = (vipLevelList || []).map((v) => v.value);
                      const isAllSelected = val.length === allValues.length && allValues.length > 0;

                      return (
                        <div>
                          <div
                            style={{
                              padding: '8px 12px',
                              cursor: 'pointer',
                              color: '#165DFF',
                            }}
                            onClick={() => {
                              if (isAllSelected) {
                                form.setFieldValue('vipLevels', []);
                              } else {
                                form.setFieldValue('vipLevels', allValues);
                              }
                            }}
                          >
                            {isAllSelected ? t['subordinateList.columns.cancleAll'] : t['subordinateList.columns.all']}
                          </div>
                          <Divider style={{ margin: '4px 0' }} />
                          {menu}
                        </div>
                      );
                    }}
                    onChange={(val) => {
                      form.setFieldValue('vipLevels', val);
                    }}
                  />
                </FormItem>
              </Col>

              <Col span={3}>
                <FormItem 
                  field="timeType"
                  labelCol={{ flex: 'none' }}
                  wrapperCol={{ flex: 1 }} 
                >
                  <Select
                    options={getTimeType(t)}
                  ></Select>
                </FormItem>
              </Col>

              <Col span={7}>
                <FormItem 
                  field="timePeriod"
                  labelCol={{ flex: 'none' }}
                  wrapperCol={{ flex: 1 }} 
                >
                  <DatePicker.RangePicker
                    allowClear
                    disabledDate={(date) => dayjs(date).isAfter(dayjs())}
                  />
                </FormItem>
              </Col>

              <Col span={7}>
                <FormItem
                  label={t['subordinateList.detail.columns.memberAccount'] + ':'}
                  field="memberName"
                  labelCol={{ flex: 'none' }}
                  wrapperCol={{ flex: 1 }} 
                >
                  <Input allowClear />
                </FormItem>
              </Col>
              <Col span={3}>
                <FormItem
                  field="fuzzySearch"
                >
                  <Checkbox>模糊搜索</Checkbox>
                </FormItem>
              </Col>
            </Row>
          </Col>
          <Col span={2}>
            <Row justify="end">
              <Button
                style={{ marginRight: 15 }}
                type="primary"
                onClick={handleSubmit}
              >
                {t['subordinateList.search']}
              </Button>
              {/* <Button onClick={handleReset}>{t['subordinateList.detail.reset']}</Button> */}
            </Row>
          </Col>
        </Row>
      </Form>
    </div>
  )
}

export default SearchForm
