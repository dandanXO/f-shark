import React, { useMemo, useCallback, useState, useEffect } from 'react'
import { Table, Card, Button } from '@arco-design/web-react'
import locale from './locale'

import { getBindBankColumns, getBindUsdtColumns } from './constants'

import useLocale from '@/utils/useLocale'
import Title from '@arco-design/web-react/es/Typography/title'

import { useRequest } from 'ahooks'
import {
  getBindedUsdtList as getMemberUsdtList,
  getPaymentInfos as getMemberBankList,
} from './api'
import styles from './styles/index.module.less'
import BindModal from './bind'
import UnbindModal from './unbind'
import RechargeModal from './recharge'
import WithdrawModal from './withdraw'
import {
  rechargeForOwnPermission,
  withdrawPermission,
} from '@/utils/permission'
import { fetchUserInfo } from '@/service/common'

function BindHistoryTable() {
  const t = useLocale(locale)

  const [bindType, setBindType] = useState<'bindBankCard' | 'bindUSDT'>()
  const [unbindType, setUnbindType] = useState<
    'deleteBankCard' | 'deleteUSDT'
  >()

  const [rechargeVisible, setRechargeVisible] = useState(false)
  const [withdrawVisible, setWithdrawVisible] = useState(false)

  const [tableRecord, setTableRecord] = useState({})

  const {
    data: bankData,
    refresh: refreshBankData,
    loading: bankLoading,
  } = useRequest(async () => {
    const res = await getMemberBankList({})
    return res.data
  })
  const {
    data: usdtData,
    refresh: refreshUsdtData,
    loading: usdtLoading,
  } = useRequest(async () => {
    const res = await getMemberUsdtList({})
    return res.data
  })

  const {
    data: userData,
    run,
    loading: UserDataLoading,
  } = useRequest(fetchUserInfo, {
    manual: true,
  })
  // 观察 bindType 的变化
  useEffect(() => {
    if (bindType === 'bindBankCard') {
      run()
    }
  }, [bindType, run])

  const tableCallback = useCallback(async (record, type) => {
    console.log('record:', record)
    // 删除银行
    if (type === 'delete.bank') {
      // await deleteMemberBank({ cardId: record.cardId })
      /* Message.success(t['message.deleteSuccess'] + '!')
        refreshBankData() */
      setTableRecord(record)
      setUnbindType('deleteBankCard')
    }
    // 删除usdt
    if (type === 'delete.usdt') {
      // await deleteMemberUsdt({ id: record.id })
      /* Message.success(t['message.deleteSuccess'] + '!')
        refreshUsdtData() */
      setTableRecord(record)
      setUnbindType('deleteUSDT')
    }
  }, [])

  // const deviceColumns = useMemo(() => getBindDeviceColumns(t), [t])
  const bankColumns = useMemo(
    () => getBindBankColumns(t, tableCallback),
    [t, tableCallback]
  )
  const usdtColumns = useMemo(
    () => getBindUsdtColumns(t, tableCallback),
    [t, tableCallback]
  )

  const handleCancelBindModal = () => {
    setBindType(undefined)
  }

  const handleCancelUnBindModal = () => {
    setUnbindType(undefined)
  }

  const refreshTable = (type) => {
    if (type === 'bank') {
      refreshBankData()
    } else {
      refreshUsdtData()
    }
  }

  const handleRechargeBtnClick = () => {
    setRechargeVisible(true)
  }

  const handleCancelRechargeModal = () => {
    setRechargeVisible(false)
  }

  const handleWithdrawBtnClick = () => {
    setWithdrawVisible(true)
  }

  const handleCancelWithdrawModal = () => {
    setWithdrawVisible(false)
  }

  return (
    <Card>
      <div className={styles['recharge-withdraw-btns']}>
        {rechargeForOwnPermission() && (
          <Button onClick={handleRechargeBtnClick}>
            {t['menu.change.topUp']}
          </Button>
        )}
        {withdrawPermission() && (
          <Button onClick={handleWithdrawBtnClick}>
            {t['menu.change.withdraw']}
          </Button>
        )}
      </div>
      <Title heading={6} style={{ marginTop: '20px' }}>
        <div className={styles['table-head']}>
          <div>{t['member.detail.bind.bankCard']}:</div>
          <div>
            <Button onClick={() => setBindType('bindBankCard')}>
              {t['profile.payment.addBank']}
            </Button>
          </div>
        </div>
      </Title>
      <Table
        placeholder="-"
        border
        borderCell
        rowKey="bankId"
        pagination={false}
        columns={bankColumns}
        data={bankData}
        loading={bankLoading}
      />
      <div style={{ color: '#bb1313', fontSize: '12px', marginTop: '16px' }}>
        {t['member.detail.bind.cardTip']}
      </div>

      <Title heading={6} style={{ marginTop: '20px' }}>
        <div className={styles['table-head']}>
          <div>{t['member.detail.bind.virtualCurrencyAddress']}:</div>
          {usdtData?.length < 1 && (
            <div>
              <Button onClick={() => setBindType('bindUSDT')}>
                {t['profile.payment.crypto.comfirm.notAddCard']}
              </Button>
            </div>
          )}
        </div>
      </Title>
      <Table
        placeholder="-"
        border
        borderCell
        rowKey="id"
        pagination={false}
        columns={usdtColumns}
        data={usdtData}
        loading={usdtLoading}
      />
      {!UserDataLoading && (
        <BindModal
          key={Math.random()}
          visiable={!!bindType}
          onCancelModal={handleCancelBindModal}
          cardHolder={bankData?.[0]?.name}
          type={bindType}
          onfresh={refreshTable}
        />
      )}
      <UnbindModal
        key={Math.random()}
        visiable={!!unbindType}
        onCancelModal={handleCancelUnBindModal}
        type={unbindType}
        record={tableRecord}
        onfresh={refreshTable}
      />
      <RechargeModal
        visible={rechargeVisible}
        onCancelModal={handleCancelRechargeModal}
        key={Math.random()}
      />
      <WithdrawModal
        visible={withdrawVisible}
        onCancelModal={handleCancelWithdrawModal}
        key={Math.random()}
      />
    </Card>
  )
}

export default BindHistoryTable
