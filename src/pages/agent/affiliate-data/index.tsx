import React from 'react'
import { Card, PaginationProps, Table } from '@arco-design/web-react'
import { useCallback, useMemo, useState } from 'react'
import SearchForm from './search-form'
import { usePagination } from 'ahooks'
import useLocale from '@/utils/useLocale'
import locale from './locale'
import {
  AffiliateDataListSearchProps,
  getAffiliateDataColumn,
} from './constants'
import AffiliateDataDetail from './details/details'
import { getAffiliateStatisticList } from './api'
import dayjs from '@/utils/timeZone'
import EllipsisTooltip from '@/components/Ellipsis'

function AffiliateData() {
  const t = useLocale(locale)
  const [searchParams, setSearchParams] =
    useState<AffiliateDataListSearchProps>()
  const [selectedMemberId, setSelectedMemberId] = useState<number>()
  const [showDetail, setShowDetail] = useState(false)
  const { data, loading, pagination, refresh } = usePagination(
    async ({ current, pageSize }) => {
      const res = await getAffiliateStatisticList({
        current,
        size: pageSize,
        beginDate: Number(
          dayjs().subtract(2, 'month').format('YYYY-MM').replace(/[-]/g, '')
        ),
        endDate: Number(dayjs().format('YYYY-MM').replace(/[-]/g, '')),
        type: 3,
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

  const tableCallback = useCallback(async (record: any, type: string) => {
    setSelectedMemberId(record)
    setShowDetail(true)
  }, [])

  const columns = useMemo(
    () => getAffiliateDataColumn(t, tableCallback),
    [t, tableCallback]
  )

  const summary = (currentData) => {
    const getSummaryValue = (key) => {
      const sum = currentData.reduce((prev, next) => prev + next[key], 0)
      return sum ? parseFloat(sum.toFixed(2)) : '-'
    }
    return (
      <Table.Summary.Row>
        <Table.Summary.Cell style={{ textAlign: 'center' }}>
          {t['affiliateData.columns.summary']}
        </Table.Summary.Cell>
        <Table.Summary.Cell style={{ textAlign: 'center' }}>
          <EllipsisTooltip
            title={getSummaryValue('newMembers')}
          ></EllipsisTooltip>
        </Table.Summary.Cell>
        <Table.Summary.Cell style={{ textAlign: 'center' }}>
          <EllipsisTooltip
            title={getSummaryValue('firstRechargeMemberCount')}
          ></EllipsisTooltip>
        </Table.Summary.Cell>
        <Table.Summary.Cell style={{ textAlign: 'center' }}>
          <EllipsisTooltip
            title={getSummaryValue('betMemberCount')}
          ></EllipsisTooltip>
        </Table.Summary.Cell>
        <Table.Summary.Cell style={{ textAlign: 'center' }}>
          <EllipsisTooltip
            title={getSummaryValue('validMemberCount')}
          ></EllipsisTooltip>
        </Table.Summary.Cell>
        <Table.Summary.Cell style={{ textAlign: 'center' }}>
          <EllipsisTooltip
            title={getSummaryValue('rechargeMemberCount')}
          ></EllipsisTooltip>
        </Table.Summary.Cell>
        <Table.Summary.Cell style={{ textAlign: 'center' }}>
          <EllipsisTooltip
            title={getSummaryValue('withdrawMemberCount')}
          ></EllipsisTooltip>
        </Table.Summary.Cell>
        <Table.Summary.Cell style={{ textAlign: 'center' }}>
          <EllipsisTooltip
            title={getSummaryValue('firstRechargeMemberAmount')}
          ></EllipsisTooltip>
        </Table.Summary.Cell>
        <Table.Summary.Cell style={{ textAlign: 'center' }}>
          <EllipsisTooltip
            title={getSummaryValue('rechargeAmount')}
          ></EllipsisTooltip>
        </Table.Summary.Cell>
        <Table.Summary.Cell style={{ textAlign: 'center' }}>
          <EllipsisTooltip
            title={getSummaryValue('validBetAmount')}
          ></EllipsisTooltip>
        </Table.Summary.Cell>
        <Table.Summary.Cell style={{ textAlign: 'center' }}>
          <EllipsisTooltip
            title={getSummaryValue('companyProfit')}
          ></EllipsisTooltip>
        </Table.Summary.Cell>
        <Table.Summary.Cell style={{ textAlign: 'center' }}>
          <EllipsisTooltip
            title={getSummaryValue('dividend')}
          ></EllipsisTooltip>
        </Table.Summary.Cell>
      </Table.Summary.Row>
    )
  }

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

  const handleSearch = (params) => {
    setSearchParams(params)
  }
  return (
    <Card>
      <SearchForm
        onSubmit={handleSearch}
        // addAgent={() =>
        //   setCreateModalData({
        //     ...CreateModalData,
        //     visiable: true,
        //   })
        // }
      ></SearchForm>
      <Table
        border
        borderCell
        loading={loading}
        pagination={pager}
        columns={columns}
        data={data?.list}
        summary={(currentData) => (
          <Table.Summary>{summary(currentData)}</Table.Summary>
        )}
        scroll={{ x: 1500 }}
      ></Table>
      {showDetail && selectedMemberId && (
        <AffiliateDataDetail
          visible={showDetail}
          setVisible={setShowDetail}
          subAgentUserId={selectedMemberId}
        ></AffiliateDataDetail>
      )}
    </Card>
  )
}

export default AffiliateData
