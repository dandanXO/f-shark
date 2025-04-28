import { setTimeDisplay } from '@/utils/setTimeDisplay'
import { ColumnProps } from '@arco-design/web-react/es/Table'

const withdrawalStatusOptions = (t: { [key: string]: string }) => [
  {
    value: 0,
    label: t['withdrawalRecord.status.automaticRiskControlToBeReviewed'],
  },
  {
    value: 1,
    label: t['withdrawalRecord.status.automaticReviewOfRiskControl'],
  },
  {
    value: 2,
    label:
      t[
        'withdrawalRecord.status.theAutomaticReviewOfTheRiskControlIsNotPassed'
      ],
  },
  {
    value: 3,
    label: t['withdrawalRecord.status.passTheManualReviewOfRiskControl'],
  },
  {
    value: 4,
    label:
      t[
        'withdrawalRecord.status.theManualReviewOfRiskControlHasNotBeenApproved'
      ],
  },
  {
    value: 5,
    label: t['withdrawalRecord.status.riskControlManualReviewIsShelved'],
  },
  { value: 6, label: t['withdrawalRecord.status.threePartyAutomaticPayment'] },
  {
    value: 7,
    label: t['withdrawalRecord.status.threePartyAutomaticPaymentSuccess'],
  },
  {
    value: 8,
    label: t['withdrawalRecord.status.threePartyAutomaticPaymentFailed'],
  },
  { value: 9, label: t['withdrawalRecord.status.threePartyManualPayment'] },
  {
    value: 10,
    label: t['withdrawalRecord.status.threePartyManualPaymentSuccess'],
  },
  {
    value: 11,
    label: t['withdrawalRecord.status.threePartyManualIssuanceFails'],
  },
  { value: 12, label: t['withdrawalRecord.status.forcedReview'] },
  {
    value: 13,
    label: t['withdrawalRecord.status.mandatoryReviewSuccessfully'],
  },
  {
    value: 14,
    label: t['withdrawalRecord.status.compulsoryReviewAndRejection'],
  },
  { value: 30, label: t['withdrawalRecord.status.contribute'] },
  { value: 31, label: t['withdrawalRecord.status.fail'] },
]

// const withdrawalTypeOptions = (t: { [key: string]: string }) => [
//   {
//     value: 1,
//     label: t['withdrawalRecord.withdrawalMethod.onlineBankingToPay'],
//   },
//   { value: 2, label: t['withdrawalRecord.withdrawalMethod.bankCardTransfer'] },
//   { value: 3, label: t['withdrawalRecord.withdrawalMethod.bankCardScanCode'] },
//   {
//     value: 4,
//     label: t['withdrawalRecord.withdrawalMethod.momoElectronicWallet'],
//   },
//   {
//     value: 5,
//     label: t['withdrawalRecord.withdrawalMethod.zaloElectronicWallet'],
//   },
//   {
//     value: 6,
//     label: t['withdrawalRecord.withdrawalMethod.viettelElectronicWallet'],
//   },
// ]

export const getWithdrawalHistoryColumns = (
  t: {
    [key: string]: string
  },
  depositTypeOptions: { label: string; value: string }[]
): ColumnProps[] => {
  return [
    {
      width: 90,
      title: t['withdrawalRecord.columns.withdrawalTime'],
      dataIndex: 'createTime',
      align: 'center',
      render: (timeStamp) => {
        return setTimeDisplay(timeStamp)
      },
    },
    {
      width: 90,
      title: t['withdrawalRecord.columns.WithdrawalId'],
      dataIndex: 'orderId',
      align: 'center',
    },
    {
      width: 60,
      title: t['withdrawalRecord.columns.withdrawalAmount'],
      dataIndex: 'amount',
      align: 'center',
    },
    {
      width: 60,
      title: t['withdrawalRecord.columns.withdrawalMethod'],
      dataIndex: 'method',
      align: 'center',
      render: (value) => {
        return depositTypeOptions?.find((item) => item.value === value)?.label
      },
    },
    {
      width: 60,
      title: t['withdrawalRecord.columns.status'],
      dataIndex: 'status',
      align: 'center',
      render: (value) => {
        return (
          <span
            style={{
              color: value == 30 ? 'green' : value == 31 ? 'red' : 'blue',
            }}
          >
            {
              withdrawalStatusOptions(t)?.find(
                (item) => item.value === Number(value)
              )?.label
            }
          </span>
        )
      },
    },
  ]
}
