import React from 'react'
import useLocale from '@/utils/useLocale'
import { ColumnProps } from '@arco-design/web-react/es/Table'
import { Tag } from '@arco-design/web-react'
import dayjs from '@/utils/timeZone'
import { map } from 'lodash'
import Money from '@/components/Money'

export const defaultRangePickerValue = [
  dayjs().subtract(29, 'days').startOf('d').valueOf(),
  dayjs().endOf('d').valueOf(),
]

export const getTypeOptions = (typeList) => {
  const options = map(typeList, (item: any) => {
    return { value: item.code, label: item.name }
  })
  return options
}

export const statusOptions = (t: { [key: string]: string }) => [
  { value: -1, label: t['AgentDetail.search.all'] },
  { value: 0, label: t['AgentDetail.search.pending'] },
  { value: 1, label: t['AgentDetail.search.ok'] },
  { value: 2, label: t['AgentDetail.search.faliled'] },
]

interface StatusTagProps {
  status: number
}

const StatusTag: React.FC<StatusTagProps> = ({ status }) => {
  const t = useLocale()
  const statusMap = {
    0: { color: 'blue', text: t['menu.change.processing'] },
    1: { color: 'green', text: t['table.success'] },
    2: { color: 'red', text: t['table.fail'] },
  }
  const { color, text } = statusMap[status]
  return <Tag color={color}>{text}</Tag>
}

export function getAgentChangeRecordColumns(t: {
  [key: string]: string
}): ColumnProps[] {
  return [
    {
      width: 180,
      title: t['AgentChangeRecordTable.columns.registrationTime'],
      dataIndex: 'updateTime',
      align: 'center',
      render: (timeStamp) => dayjs(timeStamp).format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      title: t['AgentChangeRecordTable.columns.dealType'],
      dataIndex: 'subType',
      align: 'center',
      render: (value) => {
        return (
          transactionOptions(value)?.filter((item) => {
            return item.value === value
          })?.[0]?.label || '-'
        )
      },
    },
    {
      title: t['AgentChangeRecordTable.member.associated'],
      dataIndex: 'userName',
      align: 'center',
      render: (value) => (value ? value : '-'),
    },
    {
      title: t['AgentChangeRecordTable.columns.amount'],
      dataIndex: 'amount',
      align: 'center',
    },
    {
      title: t['AgentChangeRecordTable.member.fee'],
      dataIndex: 'handlingFee',
      align: 'center',
      render: (value) => <Money value={value} />,
    },
    {
      title: t['AgentChangeRecordTable.member.commission'],
      dataIndex: 'payAmount',
      align: 'center',
      render: (value) => <Money value={value} />,
    },
    {
      title: t['AgentChangeRecordTable.columns.changeBefore'],
      dataIndex: 'amountBefore',
      align: 'center',
    },
    {
      title: t['AgentChangeRecordTable.columns.changeAfter'],
      dataIndex: 'amountAfter',
      align: 'center',
    },

    {
      title: t['AgentChangeRecordTable.columns.orderStutas'],
      dataIndex: 'status',
      align: 'center',
      render: (value) => <StatusTag status={value} />,
    },
    {
      width: 200,
      title: t['AgentChangeRecordTable.columns.orderNo'],
      dataIndex: 'orderId',
      align: 'center',
    },
    {
      title: t['AgentChangeRecordTable.member.remark'],
      dataIndex: 'remark',
      align: 'center',
    },
  ]
}

export const transactionOptions = (t: { [key: string]: string }) => [
  { value: -2, label: '全部' },
  { value: 1, label: '网银支付' },
  { value: 2, label: '银行卡转账' },
  { value: 3, label: '银行卡扫码' },
  { value: 4, label: 'Momo 支付' },
  { value: 5, label: 'Zalo 支付' },
  { value: 6, label: 'VTpay 支付' },
  { value: 7, label: '微信扫码支付' },
  { value: 8, label: '支付宝扫码' },
  { value: 9, label: '支付宝转账' },
  { value: 10, label: '支付宝小荷包' },
  { value: 11, label: '微信转账支付' },
  { value: 12, label: '支付宝钉钉' },
  { value: 13, label: '支付宝大额' },
  { value: 14, label: '支付宝小额' },
  { value: 15, label: '抖音红包' },
  { value: 16, label: '支付宝话费' },
  { value: 17, label: '微信话费' },
  { value: 18, label: '云闪付' },
  { value: 19, label: '支付宝小额扫码' },
  { value: 20, label: '数字人民币' },
  { value: 21, label: '微信小额扫码' },
  { value: 30, label: 'K豆钱包' },
  { value: 31, label: 'C豆钱包' },
  { value: 100, label: '虚拟币支付' },
  { value: 1001, label: '银行卡提现' },
  { value: 1002, label: 'USDT提现' },
  { value: 2001, label: '转帐' },
  { value: 3000, label: '充值活动' },
  { value: 3001, label: '返水活动' },
  { value: 3002, label: '电子救济金' },
  { value: 3003, label: '每周投注送奖金' },
  { value: 3004, label: '瓜分大奖' },
  { value: 3005, label: '生日礼金' },
  { value: 3006, label: '晋级礼金' },
  { value: 3007, label: '每月红包' },
  { value: 3008, label: '春节红包' },
  { value: 3009, label: 'Free Spin' },
  { value: 3010, label: '每日签到' },
  { value: 3011, label: '好友邀请' },
  { value: 3012, label: '欧洲杯预热活动' },
  { value: 3014, label: '点球活动' },
  { value: 3015, label: '中秋活动' },
  { value: 3016, label: '体育五大联赛活动' },
  { value: 3017, label: '余额宝活动' },
  { value: 3018, label: '体育首单包赔活动' },
  { value: 3019, label: '电子幸运单活动' },
  { value: 3020, label: '欧冠杯每日负盈利活动' },
  { value: 3021, label: '返水加赠活动' },
  { value: 3022, label: '春节排行活动' },
  { value: 3100, label: '加-活动红利' },
  { value: 3101, label: '减-红利扣回' },
  { value: 4001, label: '代理钱包' },
  { value: 4002, label: '体验金' },

  { value: 5000, label: '人工充值' },
  { value: 5001, label: '充值补款' },
  { value: 5002, label: '游戏补分' },
  { value: 5003, label: '转账补分' },
  { value: 5004, label: '活动红利' },
  { value: 5005, label: '减币退回' },
  { value: 5006, label: '其他加币' },
  { value: 5007, label: '提款冲正补款' },

  { value: 5101, label: '代理人工充值' },
  { value: 5102, label: '错误代充加回' },
  { value: 5103, label: '佣金调整加币' },
  { value: 5104, label: '体验金调整加币' },

  { value: 6000, label: '误充扣回' },
  { value: 6001, label: '系统扣回' },
  { value: 6002, label: '红利扣回' },
  { value: 6003, label: '人工提现' },
  { value: 6004, label: '其他减币' },
  { value: 6005, label: '套利扣除' },

  { value: 6100, label: '佣金调整减币' },
  { value: 6101, label: '代理人工提现' },
  { value: 6102, label: '体验金调整减币' },
  { value: 6103, label: '体验金清零' },
  { value: 7000, label: '佣金结算' },

  { value: 8000, label: 'DG红包活动' },
  { value: 8001, label: 'DG博饼活动' },
  { value: 9000, label: 'DG打赏主播' },
  { value: 9001, label: 'DG打赏荷官' },
  { value: -1, label: '未知' },
]
