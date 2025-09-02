import React, { useMemo, useState } from 'react'
import { usePagination } from 'ahooks'
import { PaginationProps, Drawer, Card, Table, Breadcrumb  } from '@arco-design/web-react'
import useLocale from '@/utils/useLocale'
import locale from '../locale'
import { getAffiliateDataDetailColumn } from './constants'
import SearchForm from './search-form'
import { getAffiliateDataDetailList } from './api'
import dayjs from '@/utils/timeZone'
import {
  AffiliateDataDetailListSearchProps,
  defaultRangePickerValue,
} from './constants'
const t = useLocale(locale)
export default function AffiliateDataDetail({
  visible,
  setVisible,
  subAgentUserId,
  detail
}: {
  visible: boolean
  setVisible: React.Dispatch<React.SetStateAction<boolean>>
  subAgentUserId: number
  detail: any
}) {
  const [searchParams, setSearchParams] =
    useState<AffiliateDataDetailListSearchProps>({
      statisticBeginDate: Number(
        dayjs().startOf('month').format('YYYYMMDD')
      ),
      statisticEndDate: Number(
        dayjs().format('YYYYMMDD')
      ),
      beginTime: Number(dayjs().startOf('month').valueOf()),
      endTime: Number(dayjs().valueOf()),
      timeType: 1,
      memberUserName: '',
    })
  const { data, pagination, loading } = usePagination(
    async ({ current, pageSize }) => {
      // console.log(subAgentUserId)
      const res = await getAffiliateDataDetailList({
        current,
        size: pageSize,
        subAgentUserId: subAgentUserId,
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

  const afterClose = () => {
    setVisible(false)
  }

  const columns = useMemo(() => getAffiliateDataDetailColumn(t), [t])
  const handleSearch = (params) => {
    setSearchParams(params)
  }

  const summary = (currentData) => {
    return (
      <Table.Summary.Row>
        <Table.Summary.Cell style={{ textAlign: 'center' }}>
          {t['subordinateList.detail.columns.summary']}
        </Table.Summary.Cell>
        <Table.Summary.Cell></Table.Summary.Cell>
        <Table.Summary.Cell style={{ textAlign: 'center' }}>
          {currentData.reduce(
            (prev, next) => prev + next.firstRechargeAmount,
            0
          ) || '-'}
        </Table.Summary.Cell>
        <Table.Summary.Cell></Table.Summary.Cell>
        <Table.Summary.Cell></Table.Summary.Cell>
        <Table.Summary.Cell style={{ textAlign: 'center' }}>
          {currentData.reduce((prev, next) => prev + next.rechargeAmount, 0) ||
            '-'}
        </Table.Summary.Cell>
        <Table.Summary.Cell style={{ textAlign: 'center' }}>
          {currentData.reduce((prev, next) => prev + next.withdrawAmount, 0) ||
            '-'}
        </Table.Summary.Cell>
        <Table.Summary.Cell style={{ textAlign: 'center' }}>
          {currentData.reduce(
            (prev, next) => prev + next.insteadRechargeAmount,
            0
          ) || '-'}
        </Table.Summary.Cell>
        <Table.Summary.Cell style={{ textAlign: 'center' }}>
          {currentData.reduce((prev, next) => prev + next.validBetAmount, 0) ||
            '-'}
        </Table.Summary.Cell>
        <Table.Summary.Cell style={{ textAlign: 'center' }}>
          {currentData.reduce((prev, next) => prev + next.profit, 0) || '-'}
        </Table.Summary.Cell>
        <Table.Summary.Cell style={{ textAlign: 'center' }}>
          {currentData.reduce((prev, next) => prev + next.dividend, 0) || '-'}
        </Table.Summary.Cell>
      </Table.Summary.Row>
    )
  }
  return (
    // <Drawer
    //   // width={1400}
    //   width={1680}
    //   //   title={betData.gameName}
    //   footer={null}
    //   visible={visible}
    //   onCancel={() => setVisible(false)}
    //   afterClose={afterClose}
    // >
    <>
      <div style={{ marginBottom: '10px'}}>
        <Breadcrumb>
          <Breadcrumb.Item onClick={() => setVisible(false)}>
            <a style={{cursor: 'pointer'}}>{'<'} {t['subordinateList.back']}</a>
          </Breadcrumb.Item>
          <Breadcrumb.Item>
            {t['subordinateList.list']}
          </Breadcrumb.Item>
          <Breadcrumb.Item>
            {t['subordinateList.columns.numberOfRegisteredMembers']}
          </Breadcrumb.Item>
        </Breadcrumb>
      </div>
      <SearchForm onSubmit={handleSearch} detail={detail}></SearchForm>
      <Table
        style={{ width: '100%' }}
        loading={loading}
        pagination={pager}
        columns={columns}
        data={data?.list}
        rowKey="userId"
        border
        borderCell
        // summary={(currentData) => (
        //   <Table.Summary>{summary(currentData)}</Table.Summary>
        // )}
      ></Table>
    </>
    // </Drawer>
  )
}
