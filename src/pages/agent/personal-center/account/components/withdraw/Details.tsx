import React from 'react'
import styles from './Details.module.less'
import { amountFilter } from '@/utils/common'
import useLocale from '@/utils/useLocale'
import { Button, Message } from '@arco-design/web-react'
import { useGetFields } from '../../hooks/useDetailsFields'
import { localCache } from '@fenix/sdk/dist/utils/cache'
import OrderPanel from '../../components/OrderPanel'
import { ILastWithdrawOrderRes } from '../../api/types'
import DetailsCellGroup from '../../components/DetailsCellGroup'
import { IconCustomerService } from '@arco-design/web-react/icon'

function Details({ details }: { details?: ILastWithdrawOrderRes }) {
  const t = useLocale()

  const orderFields = useGetFields(
    {
      ...details,
      amount: amountFilter(details?.amount),
    },
    [
      {
        label: t['profile.funding.receivedAmount'],
        field: 'amount',
        hideCopyButton: true,
      },
      {
        label: t['profile.funding.receivedUSDT'],
        field: 'digitalAmount',
        hideCopyButton: true,
      },
      {
        label: t['wallet.withdraw.information.protocol'],
        field: 'protocol',
        hideCopyButton: true,
      },
      {
        label: t['wallet.withdraw.information.bankName'],
        field: 'bankName',
        hideCopyButton: true,
      },
      {
        label: t['profile.payment.crypto.bank'],
        field: 'address',
        hideCopyButton: true,
      },
      {
        label: t['wallet.withdraw.information.bankCardNo'],
        field: 'cardNo',
        hideCopyButton: true,
      },
      {
        label: t['wallet.withdraw.information.time'],
        field: 'createTime',
        hideCopyButton: true,
        isTime: true,
      },
    ]
  )

  const user = localCache.getCache('user')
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

  return (
    <div className={styles.details}>
      <OrderPanel
        type="out"
        orderId={details?.orderId}
        amount={amountFilter(details?.amount)}
        coin={details?.coin}
      />

      <DetailsCellGroup fields={orderFields} />

      <div className={styles.footer}>
        <Button
          type="primary"
          icon={<IconCustomerService />}
          onClick={handleChatwoot}
        >
          {t['wallet.GETHELP']}
        </Button>
      </div>
    </div>
  )
}

export default Details
