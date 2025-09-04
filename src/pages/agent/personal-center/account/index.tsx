import { Button, Card, Message, Spin, Typography } from '@arco-design/web-react'
import {
  IconCustomerService,
  IconDelete,
  IconPlus,
} from '@arco-design/web-react/icon'
import BindModal from './components/bind'
import UnbindModal from './components/unbind'
import RechargeModal from './components/recharge'
import WithdrawModal from './components/withdraw'
import { getBindPhone, getIsBindPhone } from '../securityCenter/api'
import BindPhoneModal, {
  BindPhoneModalProps,
} from '../securityCenter/bindPhone-modal'
// t
import useLocale from '@/utils/useLocale'
import locale from './locale'
import useForm from '@arco-design/web-react/es/Form/useForm'
// styles
import styles from './styles/index.module.less'
import { useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { GlobalContext } from '@/context'
import { useRequest } from 'ahooks'
import { fetchUserInfo } from '@/service/common'
import {
  getBindedUsdtList as getMemberUsdtList,
  getPaymentInfos as getMemberBankList,
} from './api'
import { getBindBankColumns, getBindUsdtColumns } from './constants'
import { isArray } from '@/utils/is'
import { domainFilter } from '@/utils/domain'
import { localCache } from '@fenix/sdk/dist/utils/cache'
import {
  rechargeForOwnPermission,
  withdrawPermission,
} from '@/utils/permission'

// title
const { Title } = Typography

function MyAccount() {
  // 余额
  const { balance } = useContext(GlobalContext)
  // t
  const t = useLocale(locale)

  // 表单
  const [form] = useForm()
  // 绑定手机号
  const [bindPhoneModalData, setBindPhoneModalData] =
    useState<BindPhoneModalProps | null>()
  // state
  const [bindType, setBindType] = useState<'bindBankCard' | 'bindUSDT'>()
  const [unbindType, setUnbindType] = useState<
    'deleteBankCard' | 'deleteUSDT'
  >()
  const [rechargeVisible, setRechargeVisible] = useState(false)
  const [withdrawVisible, setWithdrawVisible] = useState(false)
  const [tableRecord, setTableRecord] = useState({})
  const user = localCache.getCache('user')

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

  const { run, loading: UserDataLoading } = useRequest(fetchUserInfo, {
    manual: true,
  })

  // 获取是否绑定过手机号
  const { data: isBindPhone, refresh } = useRequest(async () => {
    const { data } = await getIsBindPhone()
    return data
  })

  // 观察 bindType 的变化
  useEffect(() => {
    if (bindType === 'bindBankCard') {
      run()
    }
  }, [bindType, run])

  const tableCallback = useCallback(async (record, type) => {
    // 删除银行
    if (type === 'delete.bank') {
      setTableRecord(record)
      setUnbindType('deleteBankCard')
    }
    // 删除usdt
    if (type === 'delete.usdt') {
      setTableRecord(record)
      setUnbindType('deleteUSDT')
    }
  }, [])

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

  const onDeleteCard = useCallback(async (record, type) => {
    // 删除银行
    if (type === 'delete.bank') {
      setTableRecord(record)
      setUnbindType('deleteBankCard')
    }
    // 删除usdt
    if (type === 'delete.usdt') {
      setTableRecord(record)
      setUnbindType('deleteUSDT')
    }
  }, [])

  // 联系客服
  const handleChatwoot = () => {
    if (window && window.$chatwoot) {
      if (user) {
        window.$chatwoot.setUser(`${user.id}`, { name: user.userName })
      }
      window.$chatwoot.toggle('open')
    } else {
      Message.error('Chatwoot is not available')
    }
  }

  // 渲染账户卡片
  const AccountCardView = () => {
    return (
      <div className={styles['account-card']}>
        <div className={styles['left-view']}>
          <div className={styles['title']}>账户余额: {balance}</div>
          <div className={styles['btn']}>
            {rechargeForOwnPermission() && (
              <Button
                type="primary"
                size="mini"
                style={{ marginRight: 15 }}
                onClick={handleRechargeBtnClick}
              >
                账户充值
              </Button>
            )}
            {withdrawPermission() && (
              <Button
                type="primary"
                size="mini"
                onClick={handleWithdrawBtnClick}
              >
                余额提现
              </Button>
            )}
          </div>
        </div>
        <div className={styles['right-view']} onClick={handleChatwoot}>
          <IconCustomerService className={styles['icon']} />
          <div>7x24在线客服</div>
        </div>
      </div>
    )
  }
  // 处理绑定卡
  const handleCard = (type: 'bindBankCard' | 'bindUSDT') => {
    // 如果绑定了手机号
    if (isBindPhone) {
      setBindType('bindBankCard')
    } else {
      setBindPhoneModalData({
        ...bindPhoneModalData,
        visiable: true,
      })
    }
  }

  // 关闭密码弹窗
  const handlePasswordCancelModal = useCallback(() => {
    setBindPhoneModalData({
      ...bindPhoneModalData,
      visiable: false,
    })
    form.resetFields()
  }, [form])

  // 提交绑定手机号弹窗
  const handleBindPhoneSubmit = useCallback(async () => {
    const res = await form.validate()

    const { data: isSuccess } = await getBindPhone({
      telArea: '+86',
      telephone: res.telephone,
      code: res.code,
    })

    if (isSuccess) {
      refresh()
      Message.success(t['message.successfullyModified'])
    } else {
      Message.error(t['navbar.existingPasswordIncorrect'])
    }
  }, [handlePasswordCancelModal, form, t])

  // 渲染银行卡
  const BankCardView = () => {
    console.log('bankData', bankData)
    return (
      <div className={styles['bank-view']}>
        <h3>银行卡</h3>
        {bankData && bankData?.length < 3 && (
          <div className={styles['bank-tips']}>最多可添加3张银行卡</div>
        )}
        <Spin loading={bankLoading}>
          <div className={styles['bank-card-list']}>
            {bankData &&
              isArray(bankData) &&
              bankData?.slice(0, 3).map((item) => {
                return (
                  <div className={styles['bank-card-item']} key={item.bankId}>
                    <div className={styles['bank-card-message']}>
                      <img
                        src={domainFilter(item.bankLogo)}
                        alt=""
                        style={{ width: 30 }}
                      />
                      <span>{item.bankName}</span>
                    </div>
                    <div className={styles['bank-card-number']}>
                      {item.cardNo}
                    </div>
                  </div>
                )
              })}
            {bankData && bankData?.length < 3 && (
              <div
                className={styles['bank-card-add']}
                onClick={() => handleCard('bindBankCard')}
              >
                {/* 添加银行卡 */}
                <IconPlus />
                <p>添加银行卡</p>
              </div>
            )}
          </div>
        </Spin>
      </div>
    )
  }

  // 渲染虚拟币
  const UsdtCardView = () => {
    return (
      <div className={styles['usdt-view']}>
        <h3>{t['member.detail.bind.virtualCurrencyAddress']}</h3>
        <div className={styles['usdt-card-list']}>
          <Spin loading={usdtLoading}>
            {usdtData &&
              isArray(usdtData) &&
              usdtData.map((item) => {
                return (
                  <div className={styles['usdt-card-item']} key={item.id}>
                    <div className={styles['usdt-card-message']}>
                      <i className={styles['usdt-icon']} />
                      <span>{item.protocol}</span>
                    </div>
                    <div className={styles['usdt-card-number']}>
                      {item.address}
                    </div>
                    <Button
                      icon={<IconDelete />}
                      type="primary"
                      status="danger"
                      size="mini"
                      className={styles.btn}
                      onClick={() => onDeleteCard(item, 'delete.usdt')}
                    >
                      删除
                    </Button>
                  </div>
                )
              })}
            {usdtData && usdtData?.length < 1 && (
              <div
                className={styles['usdt-card-add']}
                onClick={() => handleCard('bindUSDT')}
              >
                {/* 添加银行卡 */}
                <IconPlus />
                <p>添加虚拟币</p>
              </div>
            )}
          </Spin>
        </div>
      </div>
    )
  }

  return (
    <Card className={styles['card']}>
      <Title heading={5}>我的账户</Title>
      <AccountCardView />
      <BankCardView />
      <UsdtCardView />
      <RechargeModal
        visible={rechargeVisible}
        onCancelModal={handleCancelRechargeModal}
      />
      <WithdrawModal
        visible={withdrawVisible}
        onCancelModal={handleCancelWithdrawModal}
      />
      {!UserDataLoading && (
        <BindModal
          visiable={!!bindType}
          onCancelModal={handleCancelBindModal}
          cardHolder={bankData?.[0]?.name}
          type={bindType}
          onfresh={refreshTable}
        />
      )}
      <UnbindModal
        visiable={!!unbindType}
        onCancelModal={handleCancelUnBindModal}
        type={unbindType}
        record={tableRecord}
        onfresh={refreshTable}
      />
      <BindPhoneModal
        form={form}
        {...bindPhoneModalData}
        onSubmitModal={handleBindPhoneSubmit}
        onCancelModal={handlePasswordCancelModal}
        handleChatwoot={handleChatwoot}
      />
    </Card>
  )
}

export default MyAccount
