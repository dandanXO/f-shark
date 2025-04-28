import React, { useState, useMemo, useEffect } from 'react'
import {
  Table,
  Card,
  Typography,
  Select,
  DatePicker,
  PaginationProps,
} from '@arco-design/web-react'
import locale from './locale'
import { Form, Button, Grid } from '@arco-design/web-react'
import useLocale from '@/utils/useLocale'
import styles from './styles/index.module.less'
import { getSponsoredLinksColumns, sponsoredStatusOptions } from './constants'
import { getSponsoredLinks, getExportMemberList } from './api'
import { usePagination } from 'ahooks'
import { ISponsoredLinksRequest } from './api/types'
import dayjs from '@/utils/timeZone'
import { dateType } from '@/utils/setRangeDate/enum'
import { setRangePickerDate } from '@/utils/setRangeDate'

const { Row, Col } = Grid
const { useForm } = Form

export type SponsoredLinksSearchProps = Omit<
  ISponsoredLinksRequest,
  'size' | 'current' | 'userId'
>
// 默认日期
export const defaultRangePickerValue = [
  dayjs().subtract(1, 'days').startOf('d').valueOf(),
  dayjs().subtract(1, 'days').endOf('d').valueOf(),
]
type SearchProps = {
  onSubmit: React.Dispatch<SponsoredLinksSearchProps>
  onReset: React.Dispatch<void>
}

function SearchForm({ onSubmit, onReset }: SearchProps) {
  const [recentDay, setRecentDay] = useState<dateType>(dateType.yesterday)
  const t = useLocale()
  const [rangePickerValue, setRangePickerValue] = useState(
    defaultRangePickerValue
  )
  const [form] = useForm()

  useEffect(() => {
    if (recentDay === dateType.initialDay) setRangePickerDate(recentDay)
    else setRangePickerValue(setRangePickerDate(recentDay))
  }, [recentDay])

  const handleSubmit = () => {
    const values = form.getFieldsValue() as {
      domainUrl: string
      userName?: string
      domainEnable?: 0 | 1
      promoteLinkEnable?: 0 | 1
    }
    const searchParam: SponsoredLinksSearchProps = {
      statisticBegin: dayjs(rangePickerValue[0]).format('YYYYMMDD').valueOf(),
      statisticEnd: dayjs(rangePickerValue[1]).format('YYYYMMDD').valueOf(),
      enable: values.promoteLinkEnable,
    }
    onSubmit(searchParam)
  }

  const handleReset = () => {
    form.resetFields()
    setRecentDay(dateType.yesterday)
    onReset && onReset()
  }

  const handleDateChange = (date) => {
    setRangePickerValue(date)
    setRecentDay(dateType.initialDay)
  }

  return (
    <div className={styles['search-form-wrapper']}>
      <Form
        form={form}
        className={styles['search-form']}
        wrapperCol={{ span: 24 }}
      >
        <Col span={24}>
          <Row>
            <Col span={6} style={{ lineHeight: '35px' }}>
              {t['menu.promo.time']}
            </Col>

            <Col span={6}>
              <Button
                type={
                  recentDay === dateType.yesterday ? 'primary' : 'secondary'
                }
                onClick={() => setRecentDay(dateType.yesterday)}
              >
                {t['menu.detail.yesterday']}
              </Button>
            </Col>
            <Col span={6}>
              <Button
                type={recentDay === dateType.today ? 'primary' : 'secondary'}
                onClick={() => setRecentDay(dateType.today)}
              >
                {t['menu.detail.today']}
              </Button>
            </Col>
            <Col span={6}>
              <Button
                type={
                  recentDay === dateType.thisMonth ? 'primary' : 'secondary'
                }
                onClick={() => setRecentDay(dateType.thisMonth)}
              >
                {t['menu.detail.thisMonth']}
              </Button>
            </Col>
            <Col span={6}>
              <Button
                type={
                  recentDay === dateType.lastMonth ? 'primary' : 'secondary'
                }
                onClick={() => setRecentDay(dateType.lastMonth)}
              >
                {t['menu.detail.lastMonth']}
              </Button>
            </Col>

            <Col span={5}>
              <DatePicker.RangePicker
                style={{ width: 280, marginBottom: 24, marginRight: 24 }}
                disabledDate={(date) => dayjs(date).isAfter(dayjs())}
                value={rangePickerValue}
                onChange={handleDateChange}
              />
            </Col>

            <Col span={4}>
              <Form.Item field="promoteLinkEnable">
                <Select
                  placeholder={t['menu.promo.linkState']}
                  options={sponsoredStatusOptions(t)}
                  allowClear
                  style={{ width: '170px' }}
                ></Select>
              </Form.Item>
            </Col>
          </Row>
        </Col>
      </Form>
      <div className={styles['right-button']}>
        <Row>
          <Col span={6}>
            <Button type="primary" onClick={handleSubmit}>
              {t['table.search']}
            </Button>
          </Col>
          <Col span={6}>
            <Button onClick={handleReset}> {t['table.reset']}</Button>
          </Col>
        </Row>
      </div>
    </div>
  )
}

const { Title } = Typography

function SponsoredLinksTable() {
  const t = useLocale(locale)
  const tableCallback = async (record, type) => {
    if (type === 'export') {
      const res = await getExportMemberList(record?.linkCode)
    }
  }
  const columns = useMemo(() => getSponsoredLinksColumns(t, tableCallback), [t])

  const [searchParams, setSearchParams] = useState<SponsoredLinksSearchProps>({
    statisticBegin: dayjs(defaultRangePickerValue[0])
      .format('YYYYMMDD')
      .valueOf(),
    statisticEnd: dayjs(defaultRangePickerValue[1])
      .format('YYYYMMDD')
      .valueOf(),
  })

  const { data, loading, pagination } = usePagination(
    ({ current, pageSize }) =>
      getSponsoredLinks({
        ...searchParams,
        current,
        pageSize,
      }),
    {
      defaultPageSize: 10,
      defaultCurrent: 1,
      loadingDelay: 100,
      refreshDeps: [searchParams],
    }
  )

  // 分页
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

  const handleReset = () => {
    setSearchParams({
      statisticBegin: dayjs(defaultRangePickerValue[0])
        .format('YYYYMMDD')
        .valueOf(),
      statisticEnd: dayjs(defaultRangePickerValue[1])
        .format('YYYYMMDD')
        .valueOf(),
    })
  }

  return (
    <Card>
      <Title heading={6}>{t['menu.list.searchTable']}</Title>
      <SearchForm onSubmit={handleSearch} onReset={handleReset} />
      <Table
        border
        borderCell
        rowKey="link"
        loading={loading}
        pagination={pager}
        columns={columns}
        data={data?.list}
        scroll={{
          x: 1600,
          y: 400,
        }}
      />
    </Card>
  )
}

export default SponsoredLinksTable
