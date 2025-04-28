import useLocale from '@/utils/useLocale'
import { Card, Table } from '@arco-design/web-react'
import locale from './locale'
import styles from './styles/index.module.less'
import { useCallback, useMemo, useState } from 'react'
import dayjs from '@/utils/timeZone'
import { usePagination } from 'ahooks'
import { getMemberList } from './api'
import React from 'react'
import {
  IMemberInfo,
  MemberListSearchProps,
  defaultRangePickerValue,
  getMemberListColumns,
} from './constants'
import RechargeModal from '@/components/Recharge'
import SearchForm from './search-form'

function MemberList({
  setVisbleDetail,
  setMemberInfo,
}: {
  setVisbleDetail: React.Dispatch<boolean>
  setMemberInfo: React.Dispatch<IMemberInfo>
}) {
  const t = useLocale(locale)
  const [visible, setVisible] = useState(false)
  const [memberName, setMemberName] = useState()
  const [searchParams, setSearchParams] = useState<MemberListSearchProps>({
    statisticBeginDate: Number(
      dayjs(defaultRangePickerValue[0]).format('YYYYMMDD')
    ),
    statisticEndDate: Number(
      dayjs(defaultRangePickerValue[1]).format('YYYYMMDD')
    ),
    beginTime: Number(defaultRangePickerValue[0]),
    endTime: Number(defaultRangePickerValue[1]),
    timeType: 1,
    memberUserName: '',
  })

  const tableCallback = useCallback(
    async (record: any, type: string) => {
      if (type === 'detail') {
        setMemberInfo({ userId: record.userId, createTime: record.createTime })
        setVisbleDetail(true)
      }
      if (type === 'recharge') {
        setMemberName(record.userName)
        setVisible(true)
      }
    },
    [setMemberInfo, setVisbleDetail]
  )
  const { data, loading, pagination } = usePagination(
    async ({ current, pageSize }) => {
      const res = await getMemberList({
        current,
        size: pageSize,
        ...searchParams,
      })
      res.data.records[0] ? tableCallback(res.data.records[0], 'detail') : ''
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

  const columns = useMemo(
    () => getMemberListColumns(t, tableCallback),
    [t, tableCallback]
  )

  const handleSearch = (params) => {
    setSearchParams(params)
  }

  return (
    <>
      <Card className={styles['left-content']}>
        <SearchForm
          onSubmit={handleSearch}
          current={pagination.current}
          size={pagination.pageSize}
        />
        <Table
          border
          borderCell
          rowKey="userId"
          loading={loading}
          pagination={{
            ...pagination,
            sizeCanChange: true,
            showTotal: true,
            pageSizeChangeResetCurrent: true,
            showJumper: true,
          }}
          columns={columns}
          data={data && data.list}
          scroll={{ x: 1500 }}
          onRow={(record) => {
            return {
              onClick: () => {
                tableCallback(record, 'detail')
              },
            }
          }}
        />
      </Card>
      {visible && (
        <RechargeModal
          visible={visible}
          setVisible={setVisible}
          userName={memberName}
        ></RechargeModal>
      )}
    </>
  )
}

export default MemberList
