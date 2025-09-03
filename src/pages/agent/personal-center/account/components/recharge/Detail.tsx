import useLocale from '@/utils/useLocale'
import styles from './Details.module.less'

import React, { useState } from 'react'
import { Button, Modal } from '@arco-design/web-react'
import { amountFilter } from '@/utils/common'
import { useRequest } from 'ahooks'
import { depositCancel } from '../../api'
import { ILastDepositOrderRes } from '../../api/types'
import { useGetFields } from '../../hooks/useDetailsFields'
import { useCountDown } from '../../hooks/useCountDown'
import { localCache } from '@fenix/sdk/dist/utils/cache'
import OrderPanel from '../../components/OrderPanel'
import DetailsCellGroup from '../../components/DetailsCellGroup'
import BackButton from '@/components/BackButton'
import locale from '../../locale'
import ChatwootWidget from '@/components/Chatwoot'
import { IconCustomerService } from '@arco-design/web-react/icon'
import CancelIcon from '@/assets/wallet/deposit_cancel.svg'

export function CancelDeposit({
  children,
  orderId,
  onBack,
}: {
  children: React.ReactNode
  orderId: string
  onBack: () => void
}) {
  const t = useLocale(locale)

  const { runAsync } = useRequest(depositCancel, {
    manual: true,
  })

  const onCancelConfirm = async () => {
    try {
      await runAsync({ orderId })
      onBack()
    } catch (error) {}
  }

  return (
    <div
      onClick={() => {
        Modal.confirm({
          closable: true,
          icon: null,
          onConfirm: onCancelConfirm,
          content: (
            <div className={styles.content}>
              {/* <IconNotice /> */}

              <p className={styles.title}>
                {t['wallet.deposit.information.cancelTips']}
              </p>
              <p>{t['wallet.deposit.information.cancelSubTips']}</p>
            </div>
          ),
        })
      }}
    >
      {children}
      {/* <div className={styles['deposit-cancel-popup']}>
        <div className={styles.content}>
          <img
            src="/assets/wallet/icon_notice.svg"
            alt="notice"
            className="margin-bottom-[44px]"
            width={120}
            height={120}
          />

          <p className={styles.title}>
            {t['wallet.deposit.information.cancelTips']}
          </p>
          <p>{t['wallet.deposit.information.cancelSubTips']}</p>
        </div>
      </div> */}
    </div>
  )
}

function usePaymentFields(details: ILastDepositOrderRes | undefined) {
  const t = useLocale(locale)
  const type = details?.showType === 2 ? 'digital' : 'bank'
  let info = type === 'bank' ? details?.bankInfo : details?.digitalInfo

  if (type === 'digital') {
    info = Object.assign({}, info, {
      amount: amountFilter(info?.amount),
      digitalAmount: info?.digitalAmount || 0,
    })
  }
  const fieldsConfig = {
    bankInfo: [
      { label: t['wallet.deposit.information.owner'], field: 'owner' },
      {
        label: t['wallet.deposit.information.bankcardNo'],
        field: 'bankcardNo',
      },
      {
        label: t['wallet.deposit.information.bankName'],
        field: 'bankcardName',
      },
      {
        label: t['wallet.deposit.information.bankBranch'],
        field: 'bankcardBranch',
      },
      { label: t['wallet.deposit.information.keyword'], field: 'keyword' },
    ],
    digitalInfo: [
      {
        label: t['wallet.deposit.formAmountLabel'],
        field: 'amount',
        hideCopyButton: true,
      },
      {
        label: t['wallet.deposit.UsdtAmount'],
        field: 'digitalAmount',
        hideCopyButton: true,
      },
      {
        label: t['wallet.withdraw.information.protocol'],
        field: 'protocol',
        hideCopyButton: true,
      },
      { label: t['wallet.deposit.rechargeAddress'], field: 'blockAddress' },
    ],
  }
  const selectedFields =
    type === 'bank' ? fieldsConfig.bankInfo : fieldsConfig.digitalInfo
  return useGetFields(info, selectedFields)
}

function Details({
  details,
  ...props
}: {
  details?: ILastDepositOrderRes
  onBack: () => void
}) {
  const t = useLocale(locale)

  const orderFields = useGetFields(details, [
    {
      label: t['profile.funding.receivedAmount'],
      field: 'amount',
      hideCopyButton: true,
      filterAmount: true,
    },
    {
      label: t['wallet.deposit.formPayLabel'],
      field: 'paymentName',
      hideCopyButton: true,
    },
    // {
    //   label: t['wallet.information.orderId'),
    //   field: 'orderId',
    // },
    {
      label: t['wallet.deposit.information.time'],
      field: 'createTime',
      hideCopyButton: true,
      isTime: true,
    },
  ])

  const paymentFields = usePaymentFields(details)

  const [showPaymentInfo, setShowPaymentInfo] = useState(false)

  const onConfirm = () => {
    setShowPaymentInfo(true)
  }

  const onBack = () => {
    if (showPaymentInfo) {
      setShowPaymentInfo(false)
    } else {
      props.onBack()
    }
  }

  // 订单倒计时展示
  const expiredDate = details?.expiredDate
  const countDown = useCountDown(expiredDate ? expiredDate - Date.now() : 0)

  const { user } = localCache.getCache('user')
  const handleChatwoot = () => {
    ChatwootWidget.handleChatwoot()
  }

  return (
    <div className={styles.details}>
      {!showPaymentInfo ? (
        <OrderPanel
          orderId={details?.orderId}
          amount={amountFilter(details?.amount)}
          coin={details?.coin}
        />
      ) : (
        <div className={styles['payment-details-top']}>
          {countDown && (
            <div className={styles['payment-details-time']}>
              <span>{t['wallet.deposit.information.countDown']}</span>
              <span>{countDown}</span>
            </div>
          )}

          {details?.bankInfo?.qrCode && (
            <div className={styles['payment-details-qrcode']}>
              <img
                src={details?.bankInfo?.qrCode}
                alt="qrCode"
                width={102}
                height={102}
              />
            </div>
          )}
          {details?.digitalInfo?.qrCode && (
            <div className={styles['payment-details-qrcode']}>
              <img
                src={details?.digitalInfo?.qrCode}
                alt="qrCode"
                width={102}
                height={102}
              />
            </div>
          )}
        </div>
      )}

      <DetailsCellGroup
        fields={(showPaymentInfo ? paymentFields : orderFields) || []}
      />

      <div className={styles.footer}>
        <CancelDeposit
          orderId={details?.orderId as string}
          onBack={props.onBack}
        >
          <div className={styles['deposit-cancel']}>
            <CancelIcon />
            <span>{t['wallet.deposit.information.cancel']}</span>
          </div>
        </CancelDeposit>

        <p className={styles.tips}>{t['wallet.up.tips']}</p>

        <div
          className={styles[showPaymentInfo ? 'flex-between' : 'flex-center']}
        >
          {showPaymentInfo && <BackButton onClick={onBack} />}

          {(details?.bankInfo || details?.digitalInfo) && !showPaymentInfo ? (
            <Button
              type="primary"
              onClick={onConfirm}
              className={styles['ml-auto']}
            >
              {t['menu.change.topUp']}
            </Button>
          ) : (
            <Button
              type="primary"
              icon={<IconCustomerService />}
              onClick={handleChatwoot}
              className={styles['ml-auto']}
            >
              {t['wallet.GETHELP']}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

export default Details
