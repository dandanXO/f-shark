import { useState, useMemo } from 'react'
// components
import {
  Table,
  Card,
  Typography,
  PaginationProps,
} from '@arco-design/web-react'
import SearchForm, { AgentChangeRecordSearchProps } from './search-form'
// t
import locale from './locale'
// utils
import useLocale from '@/utils/useLocale'
// constants
import {
  defaultRangePickerValue,
  getAgentChangeRecordColumns,
} from './constants'
import { getAgentChangeRecord, getProxySubType, getbalanceType } from './api'
// hooks
import { usePagination, useRequest } from 'ahooks'
// cache
import { localCache } from '@fenix/sdk/dist/utils/cache'
// styles
import styles from './styles/index.module.less'
// title
const { Title } = Typography
// 用户数据
const userId = localCache.getCache('user').id

function FundDetails() {
  // t
  const t = useLocale(locale)

  const { data: balanceType } = useRequest(() => {
    return getbalanceType({ userId })
  })

  const { data: balanceSubType } = useRequest(() => {
    return getProxySubType()
  })

  // table columns
  const columns = useMemo(() => {
    return getAgentChangeRecordColumns(t, balanceType, balanceSubType)
  }, [t, balanceType, balanceSubType])

  // search params
  const [searchParams, setSearchParams] =
    useState<AgentChangeRecordSearchProps>({
      startTime: Number(defaultRangePickerValue[0]),
      endTime: Number(defaultRangePickerValue[1]),
      includeAgentRechargeMember: true,
      status: null,
      subTypes: null,
    })

  // table data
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

  // page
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

  // 搜索操作
  function handleSearch(params) {
    setSearchParams(params)
  }

  return (
    <Card className={styles['card']}>
      <Title heading={5}>{t['menu.agent.change']}</Title>
      <div style={{ display: 'flex' }}>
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

export default FundDetails
