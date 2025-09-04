import React, { useState, useMemo, useCallback, useEffect } from 'react'
import {
  Table,
  Card,
  Typography,
  DatePicker,
  PaginationProps,
} from '@arco-design/web-react'
import locale from '../locale'
import { Form, Button, Grid } from '@arco-design/web-react'
import useLocale from '@/utils/useLocale'
import styles from '../styles/index.module.less'
import { getAgentChangeRecordColumns } from './constants'
import { getAgentChangeRecord, getProxySubType, getbalanceType } from '../api'
import { usePagination, useRequest } from 'ahooks'
import { IAgentChangeRecordRequest, IBalanceTypeResponse } from '../api/types'
import dayjs from '@/utils/timeZone'
import { RecentDayEnum } from '@/service/constant'
import { localCache } from '@fenix/sdk/dist/utils/cache'

const { Row, Col } = Grid
const { useForm } = Form
const { Title } = Typography
const userId = localCache.getCache('user')?.id

export type AgentChangeRecordSearchProps = Omit<
  IAgentChangeRecordRequest,
  'size' | 'current' | 'userId'
>
// 默认日期
export const defaultRangePickerValue = [
  dayjs().subtract(29, 'days').startOf('d').valueOf(),
  dayjs().endOf('d').valueOf(),
]
type SearchProps = {
  onSubmit: React.Dispatch<AgentChangeRecordSearchProps>
  balanceType: IBalanceTypeResponse
}

function SearchForm({ onSubmit, balanceType }: SearchProps) {
  type RecentDay = keyof typeof RecentDayEnum

  const t = useLocale()
  const [form] = useForm()
  const [recentDay, setRecentDay] = useState<RecentDay>('Day30')

  const [rangePickerValue, setRangePickerValue] = useState(
    defaultRangePickerValue
  )

  function handleSubmit() {
    const values = form.getFieldsValue() as {
      status: number
      types?: number
    }
    const searchParam: AgentChangeRecordSearchProps = {
      startTime: dayjs(rangePickerValue[0]).valueOf(),
      endTime: dayjs(rangePickerValue[1]).endOf('day').valueOf(),
      includeAgentRechargeMember: true,
      status: Number(values.status),
      types: [values.types],
    }
    onSubmit(searchParam)
  }

  const handleDateChange = (date) => {
    setRecentDay('Yesterday')
    setRangePickerValue(date)
  }

  useEffect(() => {
    switch (recentDay) {
      case 'Yesterday':
        // do nothing
        break
      case 'Today':
        setRangePickerValue([
          dayjs().startOf('d').valueOf(),
          dayjs().endOf('d').valueOf(),
        ])
        break
      case 'Day7':
        setRangePickerValue([
          dayjs().subtract(6, 'days').startOf('d').valueOf(),
          dayjs().endOf('d').valueOf(),
        ])
        break
      case 'Day30':
        setRangePickerValue([
          dayjs().subtract(29, 'days').startOf('d').valueOf(),
          dayjs().endOf('d').valueOf(),
        ])
        break
    }
  }, [recentDay])
  const handleRecentDayClick = useCallback(
    (day: RecentDay) => () => {
      if (day === recentDay) {
        setRecentDay('Today')
      } else {
        setRecentDay(day)
      }
    },
    [recentDay]
  )
  function handleReset() {
    form.resetFields()
    setRecentDay('Day30')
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
                  {t['menu.promo.time']}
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
                    type={recentDay === 'Day7' ? 'primary' : 'secondary'}
                    onClick={handleRecentDayClick('Day7')}
                  >
                    {t['menu.change.aWeek']}
                  </Button>
                </Col>
                <Col span={6}>
                  <Button
                    type={recentDay === 'Day30' ? 'primary' : 'secondary'}
                    onClick={handleRecentDayClick('Day30')}
                  >
                    {t['menu.change.oneMonth']}
                  </Button>
                </Col>
              </Row>
            </Col>
            <Col span={6}>
              <DatePicker.RangePicker
                style={{ width: 280, marginBottom: 24, marginRight: 24 }}
                disabledDate={(date) => dayjs(date).isAfter(dayjs())}
                value={rangePickerValue}
                onChange={handleDateChange}
              />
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

function AgentChangeRecordTable() {
  const t = useLocale(locale)
  const { data: balanceType } = useRequest(() => {
    return getbalanceType({ userId })
  })

  const { data: balanceSubType } = useRequest(() => {
    return getProxySubType()
  })

  const columns = useMemo(() => {
    return getAgentChangeRecordColumns(t, balanceType, balanceSubType)
  }, [t, balanceType, balanceSubType])

  const [searchParams, setSearchParams] =
    useState<AgentChangeRecordSearchProps>({
      startTime: Number(defaultRangePickerValue[0]),
      endTime: Number(defaultRangePickerValue[1]),
      includeAgentRechargeMember: true,
      status: null,
      types: [null],
    })

  const { data, loading, pagination } = usePagination(
    async ({ current, pageSize }) => {
      const res = await getAgentChangeRecord({
        current,
        size: pageSize,
        ...searchParams,
      })
      return {
        total: res.data.total,
        list: res.data.records,
      }
    },
    {
      defaultPageSize: 10,
      defaultCurrent: 1,
      loadingDelay: 100,
      refreshDeps: [searchParams],
    }
  )

  const pager = useMemo<PaginationProps>(
    () => ({
      ...pagination,
      sizeCanChange: true,
      showTotal: true,
      pageSizeChangeResetCurrent: true,
      showJumper: true,
    }),
    [pagination]
  )

  function handleSearch(params) {
    setSearchParams(params)
  }

  return (
    <Card style={{ minWidth: '800px', overflow: 'auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <Title heading={5}>{t['menu.agent.change']}</Title>
        <SearchForm onSubmit={handleSearch} balanceType={balanceType} />
      </div>
      <Table
        border
        borderCell
        rowKey="id"
        scroll={{ x: true }}
        loading={loading}
        columns={columns}
        pagination={pager}
        data={data && data.list}
      />
    </Card>
  )
}

export default AgentChangeRecordTable
