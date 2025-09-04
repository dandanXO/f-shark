import React, { useEffect, useState } from 'react'
import { Button, Divider, Modal, Space } from '@arco-design/web-react'
import { IconLeft } from '@arco-design/web-react/icon'
import { MemberRow, DetailView } from '../constants'
import ProxyModal from '../proxy/ProxyModal'
import { getmemberDetail } from '../api'

import HeaderCard from './components/HeaderCard'
import OverviewGrid from './components/OverviewGrid'
import ProxyRecordsView from './ProxyRecordsView'
import WithdrawRecordsView from './WithdrawRecordsView'
import RechargeRecordsView from './RechargeRecordsView'
import WinLossView from './WinLossView'
import OrderCountView from './OrderCountView'
import dayjs from 'dayjs'
import { amountFilter } from '@/utils/common'

type Props = {
  visible: boolean
  onClose: () => void
  member: MemberRow | null
  defaultRange?: any
}

const TITLE_MAP: Record<DetailView, string> = {
  overview: '会员详情',
  proxy: '代充记录',
  withdraw: '提现记录',
  recharge: '充值记录',
  winloss: '会员输赢详情',
  orderCount: '下注单数',
}

const MemberDetailModal: React.FC<Props> = ({
  visible,
  onClose,
  member,
  defaultRange,
}) => {
  const [view, setView] = useState<DetailView>('overview')
  const [proxyVisible, setProxyVisible] = useState(false)
  const [overview, setOverview] = useState<any>(null)
  const range =
    defaultRange && defaultRange[0] && defaultRange[1]
      ? defaultRange
      : [dayjs().subtract(89, 'day').startOf('day'), dayjs().endOf('day')]

  useEffect(() => {
    if (!visible || !member) return
    setView('overview')
    ;(async () => {
      const res = await getmemberDetail({
        memberUserId: member.userId,
        statisticBegin: Number(dayjs(range[0]).format('YYYYMMDD')),
        statisticEnd: Number(dayjs(range[1]).format('YYYYMMDD')),
      })
      setOverview(res.data)
    })()
  }, [visible, member])

  const overviewItems = [
    { label: '首存金额', value: overview?.firstRechargeAmount ?? 0 },
    {
      label: '输赢',
      value: overview?.profitAmount ?? 0,
      link: 'winloss',
      isWinLoss: true,
    },
    {
      label: '代充金额',
      value: overview?.insteadRechargeAmount ?? 0,
      link: 'proxy',
    },
    {
      label: '充值金额',
      value: overview?.rechargeAmount ?? 0,
      link: 'recharge',
    },
    {
      label: '提现金额',
      value: overview?.withdrawAmount ?? 0,
      link: 'withdraw',
    },
    { label: '红利', value: overview?.dividend ?? 0 },
    { label: '返水', value: overview?.rebate ?? 0 },
    { label: '投注金额', value: overview?.betAmount ?? 0, link: 'winloss' },
    { label: '下注单数', value: overview?.betCount ?? 0, link: 'orderCount' },
    { label: '注册设备', value: overview?.device ?? '—' },
    { label: '注册域名备注', value: overview?.linkRemark ?? '—' },
  ]

  return (
    <>
      <Modal
        visible={visible}
        onCancel={onClose}
        title={TITLE_MAP[view]}
        style={{ width: 980 }}
        footer={null}
        maskClosable={false}
        unmountOnExit={false}
      >
        {view !== 'overview' && (
          <Space align="center" style={{ marginBottom: 8 }}>
            <Button
              type="text"
              icon={<IconLeft />}
              onClick={() => setView('overview')}
            >
              返回
            </Button>
          </Space>
        )}

        <HeaderCard
          overview={overview}
          member={member}
          onOpenProxy={() => setProxyVisible(true)}
          defaultRange={range}
        />

        <Divider style={{ margin: '12px 0' }} />

        {view === 'overview' ? (
          <OverviewGrid
            items={overviewItems}
            onLinkClick={(k) => setView(k as DetailView)}
          />
        ) : (
          <>
            {view === 'proxy' && member && (
              <ProxyRecordsView userId={member.userId} defaultRange={range} />
            )}
            {view === 'withdraw' && member && (
              <WithdrawRecordsView
                userId={member.userId}
                defaultRange={range}
              />
            )}
            {view === 'recharge' && member && (
              <RechargeRecordsView
                userId={member.userId}
                defaultRange={range}
              />
            )}
            {view === 'winloss' && member && (
              <WinLossView userId={member.userId} defaultRange={range} />
            )}
            {view === 'orderCount' && member && (
              <OrderCountView userId={member.userId} defaultRange={range} />
            )}
          </>
        )}
      </Modal>

      <ProxyModal
        visible={proxyVisible}
        onClose={() => setProxyVisible(false)}
        member={member || undefined}
      />
    </>
  )
}

export default MemberDetailModal
