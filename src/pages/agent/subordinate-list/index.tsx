import { Card, Message, Table, Breadcrumb } from '@arco-design/web-react'
import React, { useCallback, useMemo, useState } from 'react'
import SearchForm from './search-form'
import { usePagination } from 'ahooks'
import { creatAgent, getSubordinateList, getAffiliateStatisticList } from './api'
import useLocale from '@/utils/useLocale'
import locale from './locale'
import { getColumns, defaultdataTimePeriodValue } from './constants'
import AffiliateDataDetail from './details/details'
import dayjs from '@/utils/timeZone'
import useForm from '@arco-design/web-react/es/Form/useForm'
import SuccessModal from './success-modal'
import CreateModal from './create-modal'

function SubordinateList() {
  const t = useLocale(locale)

  const [searchParams, setSearchParams] = useState<any>({})

  const [selectedMemberId, setSelectedMemberId] = useState<number>()
  const [detail, setDetail] = useState<any>()
  const [showDetail, setShowDetail] = useState(false)

  const tableCallback = useCallback(
    (record: Record<string, any>, type: string) => {
      setSelectedMemberId(record.agentUserId)
      setDetail(record)
      setShowDetail(!!record.agentUserId)
    },
    []
  )

  const columns = useMemo(
    () => getColumns(t, tableCallback),
    [t, tableCallback]
  )
  const { loading, data, pagination, refresh } = usePagination(
    // async ({ current, pageSize }) => {
    //   const res = await getSubordinateList({
    //     current,
    //     size: pageSize,
    //     ...searchParams,
    //   })
    //   return {
    //     total: res.data.total,
    //     list: res.data.records,
    //   }
    // },
    // {
    //   refreshDeps: [searchParams],
    // }
    async ({ current, pageSize }) => {
      const res = await getAffiliateStatisticList({
        current,
        size: pageSize,
        beginDate: Number(
          dayjs(defaultdataTimePeriodValue[0]).format('YYYYMMDD')
        ),
        endDate: Number(dayjs(defaultdataTimePeriodValue[1]).format('YYYYMMDD')),
        type: 1,
        searchType: 1,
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

  const handleSearch = useCallback((values) => {
    setSearchParams(values)
  }, [])

  const handleAddAgent = () => {
    setCreateModalData({
      ...CreateModalData,
      visiable: true,
    })
  }

  const [CreateModalData, setCreateModalData] = useState<null | {
    visiable: boolean
    // agentType: number
  }>()

  const [successModalData, setSuccessModalData] = useState<null | {
    visiable: boolean
    passWrod: string
    userName: string
  }>()

  const [CreateModalForm] = useForm()
  const [SuccessModalForm] = useForm()

  // 关闭代理弹窗
  const handleCancelCreateModal = useCallback(() => {
    CreateModalForm.resetFields()
    setCreateModalData({
      ...CreateModalData,
      visiable: false,
    })
  }, [CreateModalData, CreateModalForm])

  //  提交代理弹窗
  const handleCreateModal = useCallback(() => {
    CreateModalForm.validate().then(async (res) => {
      // console.log(res, 'res')
      // !!!注册下级代理，国家code要用  CHN，后端文档未注释
      await creatAgent({
        ...res,
        searchAsgentName: undefined,
        telArea: '+86',
        countryId: 'CHN',
      })

      Message.success(t['agent.columns.actingSuccessfulCreation'])
      setCreateModalData({
        ...CreateModalData,
        visiable: false,
        // agentType: 0
      })

      setSuccessModalData({
        ...successModalData,
        visiable: true,
        userName: res.userName,
        passWrod: res.password,
      })
      refresh()
      handleCancelCreateModal()
    })
  }, [
    CreateModalForm,
    t,
    CreateModalData,
    successModalData,
    refresh,
    handleCancelCreateModal,
  ])

  // 保存成功关闭弹窗
  const handleSuccessCancelModal = useCallback(() => {
    setSuccessModalData({
      ...successModalData,
      visiable: false,
    })
  }, [successModalData])
  // 提交成功弹窗
  const handleSuccessSubmitModal = useCallback(() => {
    setSuccessModalData({
      ...successModalData,
    })
    handleSuccessCancelModal()
  }, [successModalData, handleSuccessCancelModal])

  return (
    <Card>
      <div style={{display: showDetail ? 'none' : 'block' }}>
        <div style={{ marginBottom: '10px'}}>
          <Breadcrumb>
            <Breadcrumb.Item>
              {t['subordinateList.list']}
            </Breadcrumb.Item>
          </Breadcrumb>
        </div>
        <SearchForm onSubmit={handleSearch} addAgent={handleAddAgent} />
        <Table
          placeholder="-"
          border
          borderCell
          rowKey="agentUserId"
          data={data && data.list}
          columns={columns}
          loading={loading}
          pagination={{
            ...pagination,
            sizeCanChange: true,
            showTotal: true,
            pageSizeChangeResetCurrent: true,
            showJumper: true,
          }}
        />
      </div>
      {showDetail && (
        <AffiliateDataDetail
          visible={showDetail}
          setVisible={setShowDetail}
          subAgentUserId={selectedMemberId}
          detail={detail}
        ></AffiliateDataDetail>
      )}
      <CreateModal
        {...CreateModalData}
        form={CreateModalForm}
        onCancelModal={handleCancelCreateModal}
        onSubmitModal={handleCreateModal}
      />

      <SuccessModal
        {...successModalData}
        form={SuccessModalForm}
        onCancelModal={handleSuccessCancelModal}
        onSubmitModal={handleSuccessSubmitModal}
      />
    </Card>
  )
}

export default SubordinateList
