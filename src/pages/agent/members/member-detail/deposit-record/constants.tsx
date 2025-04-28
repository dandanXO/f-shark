import { setTimeDisplay } from '@/utils/setTimeDisplay'
import { ColumnProps } from '@arco-design/web-react/es/Table'

const depositStatusOptions = (t: { [key: string]: string }) => [
  { value: 0, label: t['depositRecord.status.toBePaid'] },
  { value: 1, label: t['depositRecord.status.paymentSuccessful'] },
  { value: 2, label: t['depositRecord.status.overtime'] },
  { value: 3, label: t['depositRecord.status.memberCancel'] },
  { value: 4, label: t['depositRecord.status.makeUpBillReview'] },
  { value: 5, label: t['depositRecord.status.appraisalApproved'] },
  { value: 6, label: t['depositRecord.status.repairOrdersAreNotApproved'] },
]

// const depositTypeOptions = (t: { [key: string]: string }) => [
//   { value: 1, label: t['depositRecord.depositMethod.onlineBankingToPay'] },
//   { value: 2, label: t['depositRecord.depositMethod.bankCardTransfer'] },
//   { value: 3, label: t['depositRecord.depositMethod.bankCardScanCode'] },
//   { value: 4, label: t['depositRecord.depositMethod.momoElectronicWallet'] },
//   { value: 5, label: t['depositRecord.depositMethod.zaloElectronicWallet'] },
//   { value: 6, label: t['depositRecord.depositMethod.viettelElectronicWallet'] },
// ]

export const getRechargHistoryColumns = (
  t: {
    [key: string]: string
  },
  depositTypeOptions: { label: string; value: string }[]
): ColumnProps[] => {
  return [
    {
      title: t['depositRecord.columns.depositTime'],
      dataIndex: 'createTime',
      align: 'center',
      render: (timeStamp) => {
        return setTimeDisplay(timeStamp)
      },
    },
    {
      title: t['depositRecord.columns.depositOrderNumber'],
      dataIndex: 'orderId',
      align: 'center',
    },
    {
      title: t['depositRecord.columns.depositAmount'],
      dataIndex: 'amount',
      align: 'center',
    },
    {
      title: t['depositRecord.columns.depositMethod'],
      dataIndex: 'method',
      align: 'center',
      render: (value) =>
        depositTypeOptions?.filter((item) => {
          return item.value === value
        })[0]?.label,
    },
    {
      title: t['depositRecord.columns.status'],
      dataIndex: 'status',
      align: 'center',
      render: (value) => {
        return depositStatusOptions(t)?.find(
          (item) => item.value === Number(value)
        )?.label
      },
    },
  ]
}
