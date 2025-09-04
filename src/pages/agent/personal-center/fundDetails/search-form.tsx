import { useCallback, useEffect, useState } from 'react'
// utils
import dayjs from '@/utils/timeZone'
import useLocale from '@/utils/useLocale'
import locale from '../locale'
import { isEqual } from 'lodash'
// constant
import { statusOptions, transactionOptions } from './constants'
import { RecentDayEnum } from '@/service/constant'
// components
import { DatePicker, Select } from '@arco-design/web-react'
import { Form, Button, Grid } from '@arco-design/web-react'
// api types
import { IAgentChangeRecordRequest, IBalanceTypeResponse } from './api/types'
// styles
import styles from './styles/index.module.less'
import { defaultTimezone } from '@/utils/timeZoneConversion'

export type AgentChangeRecordSearchProps = Omit<
  IAgentChangeRecordRequest,
  'size' | 'current' | 'userId'
>
// 默认日期
export const defaultRangePickerValue = [
  dayjs().startOf('d').valueOf(),
  dayjs().endOf('d').valueOf(),
]
type SearchProps = {
  onSubmit: React.Dispatch<AgentChangeRecordSearchProps>
  balanceType?: IBalanceTypeResponse
}

const { Row, Col } = Grid
const { useForm } = Form

function SearchForm({ onSubmit }: SearchProps) {
  type RecentDay = keyof typeof RecentDayEnum

  const t = useLocale(locale)
  const [form] = useForm()
  const [recentDay, setRecentDay] = useState<RecentDay>('Today')

  const [rangePickerValue, setRangePickerValue] = useState(
    defaultRangePickerValue
  )

  // 核心：判断当前日期范围是否匹配预设时间范围（今天/昨天/本月/上月）
  const getMatchedRecentDay = (start: string, end: string) => {
    const todayStart = dayjs().format('YYYY-MM-DD')
    const todayEnd = dayjs().endOf('d').format('YYYY-MM-DD')
    const yesterdayStart = dayjs()
      .subtract(1, 'day')
      .startOf('d')
      .format('YYYY-MM-DD')
    const yesterdayEnd = dayjs()
      .subtract(1, 'day')
      .endOf('d')
      .format('YYYY-MM-DD')
    const oneMonthStart = dayjs().startOf('month').format('YYYY-MM-DD')
    const lastMonthStart = dayjs()
      .subtract(1, 'month')
      .startOf('month')
      .format('YYYY-MM-DD')
    const lastMonthEnd = dayjs()
      .subtract(1, 'month')
      .endOf('month')
      .format('YYYY-MM-DD')

    if (start === todayStart && end === todayEnd) {
      return 'Today'
    } else if (start === yesterdayStart && end === yesterdayEnd) {
      return 'Yesterday'
    } else if (start === oneMonthStart && end === todayEnd) {
      return 'OneMonth'
    } else if (start === lastMonthStart && end === lastMonthEnd) {
      return 'LastMonth'
    }
    return null // 不匹配任何预设范围
  }

  function handleSubmit() {
    const values = form.getFieldsValue() as {
      status: number
      subTypes?: number
    }

    const searchParam: AgentChangeRecordSearchProps = {
      startTime: dayjs(rangePickerValue[0]).valueOf(),
      endTime: dayjs(rangePickerValue[1]).endOf('day').valueOf(),
      includeAgentRechargeMember: true,
      status: isEqual(values.status, -1) ? undefined : values.status,
      subTypes: isEqual(values.subTypes, -2) ? undefined : [values.subTypes],
    }
    onSubmit(searchParam)
  }

  // 日期选择变化时，自动匹配对应的预设时间范围并更新按钮高亮
  const handleDateChange = (date) => {
    if (!date || date.length !== 2) return
    setRangePickerValue(date)
    // 计算匹配的时间范围
    const matchedDay = getMatchedRecentDay(date[0], date[1])
    if (matchedDay) {
      setRecentDay(matchedDay)
    } else {
      // 不匹配任何预设范围时，取消所有按钮高亮
      setRecentDay('custom' as RecentDay) // 假设RecentDayEnum有custom或用其他值占位
    }
  }

  useEffect(() => {
    switch (recentDay) {
      case 'Yesterday':
        setRangePickerValue([
          dayjs().subtract(1, 'day').startOf('d').valueOf(),
          dayjs().subtract(1, 'day').endOf('d').valueOf(),
        ])
        break
      case 'Today':
        setRangePickerValue([
          dayjs().startOf('d').valueOf(),
          dayjs().endOf('d').valueOf(),
        ])
        break
      case 'OneMonth':
        setRangePickerValue([
          dayjs().startOf('month').valueOf(),
          dayjs().endOf('d').valueOf(),
        ])
        break
      case 'LastMonth':
        setRangePickerValue([
          dayjs().subtract(1, 'month').startOf('month').valueOf(),
          dayjs().subtract(1, 'month').endOf('month').valueOf(),
        ])
        break
    }
  }, [recentDay])

  const handleRecentDayClick = useCallback(
    (day: RecentDay) => () => {
      setRecentDay(day)
    },
    [recentDay]
  )

  function handleReset() {
    form.resetFields()
    setRecentDay('Today')
    onSubmit({
      startTime: dayjs(defaultRangePickerValue[0]).valueOf(),
      endTime: dayjs(defaultRangePickerValue[1]).valueOf(),
      includeAgentRechargeMember: true,
    })
  }

  return (
    <div className={styles['form-wrapper']}>
      <Form form={form} className={styles['form']} wrapperCol={{ span: 24 }}>
        <div>
          <Row>
            <Col span={12}>
              <Row>
                <Col span={6} style={{ lineHeight: '35px' }}>
                  {t['AgentDetail.search.time']}
                </Col>
                <Col span={6}>
                  <DatePicker.RangePicker
                    style={{ width: 280, marginBottom: 24, marginRight: 24 }}
                    disabledDate={(date: any) => dayjs(date).isAfter(dayjs())}
                    value={rangePickerValue}
                    timezone={defaultTimezone}
                    onChange={handleDateChange}
                  />
                </Col>
                <Col span={6}>
                  <Button
                    type={recentDay === 'Today' ? 'primary' : 'secondary'}
                    onClick={handleRecentDayClick('Today')}
                  >
                    {t['menu.detail.today']}
                  </Button>
                </Col>
                <Col span={6}>
                  <Button
                    type={recentDay === 'Yesterday' ? 'primary' : 'secondary'}
                    onClick={handleRecentDayClick('Yesterday')}
                  >
                    {t['menu.detail.yesterday']}
                  </Button>
                </Col>
                <Col span={6}>
                  <Button
                    type={recentDay === 'OneMonth' ? 'primary' : 'secondary'}
                    onClick={handleRecentDayClick('OneMonth')}
                  >
                    {t['menu.change.oneMonth']}
                  </Button>
                </Col>
                <Col span={6}>
                  <Button
                    type={recentDay === 'LastMonth' ? 'primary' : 'secondary'}
                    onClick={handleRecentDayClick('LastMonth')}
                  >
                    {t['menu.detail.lastMonth']}
                  </Button>
                </Col>
              </Row>
            </Col>
          </Row>
        </div>
        <div>
          <Row>
            <Col span={12}>
              <Form.Item
                label={t['AgentDetail.search.type']}
                field={'subTypes'}
                initialValue={-2}
              >
                <Select
                  options={transactionOptions(t)}
                  style={{ width: 300 }}
                ></Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label={t['AgentDetail.search.status']}
                field={'status'}
                initialValue={-1}
              >
                <Select options={statusOptions(t)}></Select>
              </Form.Item>
            </Col>
          </Row>
        </div>
      </Form>
      <div className={styles['right-button']}>
        <Row gutter={12}>
          <Col span={12}>
            <Button type="primary" onClick={handleSubmit}>
              {t['table.search']}
            </Button>
          </Col>
          <Col span={12}>
            <Button onClick={handleReset}>{t['table.reset']} </Button>
          </Col>
        </Row>
      </div>
    </div>
  )
}
export default SearchForm
