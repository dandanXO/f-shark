import React, { useEffect, useState } from 'react'
import { Button, Divider, Modal, Space } from '@arco-design/web-react'
import { IconLeft } from '@arco-design/web-react/icon'
import styles from '../styles/detail-modal.module.less'
import { MemberRow, DetailView, defaultRangePickerValue } from '../constants'
import ProxyModal from '../proxy/ProxyModal'
import { getmemberDetail } from '../api'

import HeaderCard from './components/HeaderCard'
import OverviewGrid from './components/OverviewGrid'
import ProxyRecordsView from './ProxyRecordsView'
import WithdrawRecordsView from './WithdrawRecordsView'
import RechargeRecordsView from './RechargeRecordsView'
import WinLossView from './WinLossView'
import OrderCountView from './OrderCountView'

type Props = { visible: boolean; onClose: () => void; member: MemberRow | null }

const TITLE_MAP: Record<DetailView, string> = {
  overview: '會員詳情',
  proxy: '代充記錄',
  withdraw: '提現記錄',
  recharge: '充值記錄',
  winloss: '會員輸贏詳情',
  orderCount: '下注單數',
}

const MemberDetailModal: React.FC<Props> = ({ visible, onClose, member }) => {
  const [view, setView] = useState<DetailView>('overview')
  const [proxyVisible, setProxyVisible] = useState(false)
  const [overview, setOverview] = useState<any>(null)

  useEffect(() => {
    if (!visible || !member) return
    setView('overview')
    ;(async () => {
      const res = await getmemberDetail({
        memberUserId: member.userId,
        statisticBegin: Number(defaultRangePickerValue[0].format('YYYYMMDD')),
        statisticEnd: Number(defaultRangePickerValue[1].format('YYYYMMDD')),
      })
      setOverview(res.data)
    })()
  }, [visible, member])

  const range = defaultRangePickerValue as [any, any]

  const overviewItems = [
    { label: '首存金額', value: overview?.firstRechargeAmount ?? 0 },
    { label: '輸贏', value: overview?.profitAmount ?? 0, link: 'winloss' },
    {
      label: '代充金額',
      value: overview?.insteadRechargeAmount ?? 0,
      link: 'proxy',
    },
    {
      label: '充值金額',
      value: overview?.rechargeAmount ?? 0,
      link: 'recharge',
    },
    {
      label: '提現金額',
      value: overview?.withdrawAmount ?? 0,
      link: 'withdraw',
    },
    { label: '紅利', value: overview?.dividend ?? 0 },
    { label: '返水', value: overview?.rebate ?? 0 },
    { label: '投注金額', value: overview?.betAmount ?? 0, link: 'winloss' },
    { label: '下注單數', value: overview?.betCount ?? 0, link: 'orderCount' },
    { label: '註冊設備', value: overview?.device ?? '—' },
    { label: '註冊域名備註', value: overview?.linkRemark ?? '—' },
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
