import StepHeading from '@/components/StepHeading'
import styles from './Form.module.less'
import { amountFilter } from '@/utils/common'
import React, { useEffect, useMemo, useState } from 'react'
import useLocale from '@/utils/useLocale'
import locale from '../locale/index'
import QuickAmounts from '../components/QuickAmounts'
import CardList from '../components/CardList'
import {
  Button,
  Input,
  Form,
  Tabs,
  InputNumber,
  Modal,
} from '@arco-design/web-react'
import Empty from '../components/Empty'
import OTPButton from '@/components/OPTButton'
import useForm from '@arco-design/web-react/es/Form/useForm'
import { useRequest } from 'ahooks'
import { getWithdrawInfo, withdrawSubmit } from '../api'
import { Card, IWithdrawInfo } from '../api/types'
import TabPane from '@arco-design/web-react/es/Tabs/tab-pane'
import { IconRefresh } from '@arco-design/web-react/icon'
import cs from 'classnames'

type EmptyType = 0 | 1 | 2 | 3 | 4

type PromptType = 0 | 1 | 2 | 3

const FormItem = Form.Item

const WithdrawEmpty = ({
  type,
  withdrawInfo,
}: {
  type: EmptyType
  withdrawInfo?: IWithdrawInfo
}) => {
  const t = useLocale(locale)

  return (
    <Empty>
      {type === 1 && (
        <>
          <p>{t['global.failedToLoad']}</p>
          <p>{t['global.failedToLoadTips']}</p>
        </>
      )}
      {type === 4 && (
        <>
          <p>{t['wallet.withdraw.maintenance']}</p>
          <p>{t['global.contactServiceTips']}</p>
        </>
      )}
      {type === 2 && (
        <>
          <p>{t['wallet.withdraw.unableWithdraw']}</p>
          <p>
            {t['wallet.withdraw.leftAmount']}{' '}
            {amountFilter(withdrawInfo?.leftAmount)}
            {withdrawInfo?.coin}
          </p>
        </>
      )}
      {type === 3 && (
        <>
          <p>{t['wallet.withdraw.unableWithdrawForLevel']}</p>
          <p>{t['global.contactServiceTips']}</p>
        </>
      )}
    </Empty>
  )
}

const PromptDialog = ({
  showPromptType,
  withdrawInfo,
  ...props
}: {
  showPromptType: PromptType
  withdrawInfo: IWithdrawInfo
  onOpenChange: (open: boolean) => void
  open: boolean
}) => {
  const t = useLocale()

  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(props.open)
  }, [props.open])

  const onOpenChange = (open: boolean) => {
    setOpen(open)
    props.onOpenChange(open)
  }

  // 今日提现剩余额度
  const remainingAmountLimit = useMemo(() => {
    const limit =
      (withdrawInfo?.config?.dayLimitAmount ?? 0) -
      (withdrawInfo?.withdrawSumAmount ?? 0)
    return limit > 0 ? limit : 0
  }, [withdrawInfo])

  return (
    open && (
      <div>
        <div className={`${styles.promptDialog} sm:max-w-[374px]`}>
          {showPromptType === 1 && (
            <>
              <p className={styles.title}>HẾT GIỜ</p>
              <p className={styles.limitTitle}>
                {t['wallet.withdraw.noCountLimit']}
              </p>
            </>
          )}

          {showPromptType === 2 && (
            <>
              <p className={styles.title}>SỐ DƯ TIỀN KHÔNG ĐỦ</p>
              <p className={styles.limitTitle}>
                {t['wallet.withdraw.noAmountLimit']}
              </p>
              {withdrawInfo && (
                <p className={styles.limitAmount}>{remainingAmountLimit}</p>
              )}
            </>
          )}

          <div className={styles.withdrawGuide}>
            <p>{t['wallet.withdraw.prcoeed']}</p>
            <i></i>
          </div>

          <div className={styles.footer}>
            <div>
              <Button icon={'confirm'}>{t['global.confirm']}</Button>
            </div>
          </div>
        </div>
      </div>
    )
  )
}

function WithdrawForm(props: {
  onSubmit: () => void
  onLoadingChange: (loading: boolean) => void
}) {
  const t = useLocale()

  const {
    data,
    error,
    loading: withdrawInfoLoading,
    refresh,
  } = useRequest(
    async () => {
      return await getWithdrawInfo({ agentWallet: true })
    },
    {
      onSuccess: (data) => {
        setActiveBank(data?.data?.cardList?.[selectedIndex])
        setActiveUsdtBank(data?.data?.usdtList?.[selectedIndex])
      },
    }
  )

  // loading:withdrawInfoLoading状态提升到父组件使用
  useEffect(() => {
    props.onLoadingChange(withdrawInfoLoading)
  }, [props, withdrawInfoLoading])

  const withdrawInfo = useMemo(() => {
    return data?.data
  }, [data?.data])

  // 页面显示状态 0 正常，1 无数据/加载失败 2 用户提现流水不足 3 当前会员层级不可提现 ... 4 提现维护
  const [showEmptyType, setShowEmptyType] = useState<EmptyType>(0)
  useEffect(() => {
    if (withdrawInfo) {
      if (withdrawInfo.leftAmount) {
        setShowEmptyType(2)
      }
      if (!withdrawInfo.bankWithdrawOpen) {
        setShowEmptyType(4)
      }
    }

    if (error && error.code === 2078) {
      setShowEmptyType(3)
    }
  }, [error, withdrawInfo])

  const [activeTab, setActiveTab] = useState<'Fiat' | 'Cryptocurrency'>('Fiat')

  const limitAmount = useMemo(() => {
    if (activeTab === 'Fiat') {
      return [withdrawInfo?.minAmount || 0, withdrawInfo?.maxAmount || 0]
    } else {
      return [
        withdrawInfo?.usdtMinAmount || 0,
        withdrawInfo?.usdtMaxAmount || 0,
      ]
    }
  }, [withdrawInfo, activeTab])

  const [form] = useForm()

  const amount = Form.useWatch('amount', form)
  const code = Form.useWatch('code', form)

  const withdrawDisabled = useMemo(() => {
    return {
      noAmount: !amount,
      noBind:
        (activeTab === 'Fiat'
          ? withdrawInfo?.cardList
          : withdrawInfo?.usdtList || []
        )?.length === 0,
    }
  }, [activeTab, amount, withdrawInfo?.cardList, withdrawInfo?.usdtList])

  const onAmountChange = (amount: number | string) => {
    form.setFieldValue('amount', String(amount))
  }

  // 用户上一次选中的提现银行卡
  const selectedIndex = useMemo(() => {
    const index = withdrawInfo?.cardList.findIndex((v) => v.selected) || 0
    return index > 0 ? index : 0
  }, [withdrawInfo?.cardList])

  const [activeBank, setActiveBank] = useState<Card | null>(null)
  const [activeUsdtBank, setActiveUsdtBank] = useState<Card | null>(null)

  const onSelectBank = (value: Card) => {
    if (activeTab === 'Fiat') setActiveBank(value)
    else setActiveUsdtBank(value)
  }

  // const [loading, setLoading] = useState(false)

  // 提交后的提示弹框 0 不显示 1 提现次数 2 提现额度 3 提现手续费
  const [showPromptType, setShowPromptType] = useState<PromptType>(0)
  const [showPromptDialog, setShowPromptDialog] = useState(false)

  // 短信验证码弹框
  const [showCaptchaPhone, setShowCaptchaPhone] = useState(false)

  /* const { mutate: submitMutate } = useRequest(async (params) => {
    return await submitWithdraw(params)
  }, {}) */
  const { runAsync: submitMutate, loading } = useRequest(withdrawSubmit, {
    manual: true,
  })

  const onSubmit = async () => {
    await form.validate()
    if (withdrawInfo) {
      const {
        withdrawTimes = 0,
        withdrawSumAmount = 0,
        config,
        needSms,
      } = withdrawInfo
      if (config) {
        const { dayLimitCount = 0, dayLimitAmount = 0 } = config
        // 用户当日的提现次数
        if (withdrawTimes >= dayLimitCount) {
          setShowPromptType(1)
          setShowPromptDialog(true)
          return
        }

        // 用户当日的提现额度
        if (+amount + withdrawSumAmount > dayLimitAmount) {
          setShowPromptType(2)
          setShowPromptDialog(true)
          return
        }
      }

      // 短信验证
      if (needSms) {
        setShowCaptchaPhone(true)
        return
      }

      submit()
    }
  }

  const submit = async () => {
    await form.validate()
    const code = form.getFieldValue('code')
    let params: any = {
      amount: +amount,
      coin: withdrawInfo?.coin,
      agentWallet: true,
    }
    if (activeTab === 'Fiat' && activeBank?.cardId) {
      params.cardId = activeBank.cardId
    }
    if (activeTab !== 'Fiat' && activeUsdtBank?.id) {
      params.usdtId = activeUsdtBank.id
    }
    if (code) {
      params = Object.assign({}, params, { code })
    }

    // setLoading(true)
    await submitMutate(params)

    props.onSubmit()
    setShowCaptchaPhone(false)
  }

  const changeTab = (tab: string) => {
    setActiveTab(tab)
  }

  return withdrawInfo && !showEmptyType ? (
    <div className={styles.formWrap}>
      <Tabs activeTab={activeTab} onClickTab={changeTab}>
        <TabPane key="Fiat" title={t['profile.payment.tab.fiat']}></TabPane>
        <TabPane
          key="Cryptocurrency"
          title={t['profile.payment.tab.cryptocurrency']}
        ></TabPane>
      </Tabs>
      <Form form={form}>
        <div className={styles.balance}>
          <span>
            {t['wallet.currentBalance']} {amountFilter(withdrawInfo.balance)}{' '}
            {data?.data.coin}
          </span>

          <IconRefresh
            onClick={() => !withdrawInfoLoading && refresh()}
            className={cs([
              { [styles.rotating]: withdrawInfoLoading },
              styles['refresh-icon'],
            ])}
          />
        </div>

        <StepHeading index={1} text={t['wallet.step1.title.down']} />

        <CardList
          list={
            activeTab === 'Fiat'
              ? withdrawInfo.cardList
              : withdrawInfo.usdtList || []
          }
          activeTab={activeTab}
          selectedIndex={selectedIndex}
          onChange={onSelectBank}
        />

        <StepHeading index={2} text={t['wallet.step2.title.down']} />

        <FormItem
          field="amount"
          rules={[
            {
              required: true,
              validator(value, cb) {
                if (
                  typeof value === 'undefined' ||
                  value < limitAmount?.[0] ||
                  value > limitAmount?.[1]
                ) {
                  return cb(
                    t['wallet.amountInput.limit']
                      .replace('{minAmount}', amountFilter(limitAmount?.[0]))
                      .replace('{maxAmount}', amountFilter(limitAmount?.[1]))
                      .replace('{coin}', withdrawInfo.coin)
                  )
                }

                return cb()
              },
            },
          ]}
        >
          <InputNumber
            suffix={
              <span>
                {t['wallet.amountInput.limit']
                  .replace('{minAmount}', amountFilter(limitAmount?.[0]))
                  .replace('{maxAmount}', amountFilter(limitAmount?.[1]))
                  .replace('{coin}', withdrawInfo.coin)}
              </span>
            }
          />
        </FormItem>

        <QuickAmounts
          amounts={
            activeTab === 'Fiat'
              ? withdrawInfo.recommendAmount
              : withdrawInfo.usdtRecommendAmount
          }
          amount={amount}
          coin={withdrawInfo?.coin}
          onChange={(amount) => onAmountChange(amount)}
        />

        <div>
          <Button
            type="primary"
            loading={loading}
            onClick={onSubmit}
            disabled={withdrawDisabled?.noAmount || withdrawDisabled?.noBind}
          >
            {t['global.withdraw']}
          </Button>
        </div>
      </Form>

      <PromptDialog
        showPromptType={showPromptType}
        withdrawInfo={withdrawInfo}
        onOpenChange={(v) => setShowPromptDialog(v)}
        open={showPromptDialog}
      />
      <Modal
        visible={showCaptchaPhone}
        footer={null}
        onCancel={() => {
          setShowCaptchaPhone(false)
        }}
      >
        <Form form={form}>
          <FormItem field="code">
            <Input
              placeholder="OTP"
              suffix={<OTPButton validateType="withdraw" />}
            />
          </FormItem>
        </Form>
        <Button
          disabled={!code}
          type="primary"
          onClick={submit}
          style={{ margin: '0 auto' }}
        >
          {t['global.confirm']}
        </Button>
      </Modal>
    </div>
  ) : (
    <WithdrawEmpty type={showEmptyType} withdrawInfo={withdrawInfo} />
  )
}

export default WithdrawForm
