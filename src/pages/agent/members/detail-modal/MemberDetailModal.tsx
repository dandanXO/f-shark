import React, { useEffect, useState } from 'react'
import {
  Button,
  Modal,
  Table,
  Tag,
  Typography,
  Space,
  DatePicker,
  Form,
  Divider,
} from '@arco-design/web-react'
import { IconLeft } from '@arco-design/web-react/icon'
import styles from '../styles/detail-modal.module.less'
import {
  MemberRow,
  DetailView,
  DEFAULT_PAGE_SIZE,
  ProxyRecord,
  WithdrawRecord,
  RechargeRecord,
  WinLossDetailRow,
  OrderCountRow,
  defaultRangePickerValue,
} from '../constants'
import ProxyModal from '../proxy/ProxyModal'
import { getmemberDetail } from '../api'
import {
  getAgentRechargHistory,
  getRechargHistory,
  getWithdrawalHistory,
  getBetHistory,
  getOrders,
} from './api'
import dayjs from 'dayjs'
import { amountFilter } from '@/utils/common'

const { Text } = Typography

type Props = {
  visible: boolean
  onClose: () => void
  member: MemberRow | null
}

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

  // 上半部固定區塊
  const [overview, setOverview] = useState<any>(null)

  // 查詢表單 + 分頁
  const [form] = Form.useForm()
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)
  const [proxyVisible, setProxyVisible] = useState(false)

  // 各子頁資料
  const [proxyRows, setProxyRows] = useState<ProxyRecord[]>([])
  const [withdrawRows, setWithdrawRows] = useState<WithdrawRecord[]>([])
  const [rechargeRows, setRechargeRows] = useState<RechargeRecord[]>([])
  const [winLossRows, setWinLossRows] = useState<WinLossDetailRow[]>([])
  const [orderCountRows, setOrderCountRows] = useState<OrderCountRow[]>([])

  useEffect(() => {
    if (!visible) return
    setView('overview')
    setPage(1)
    getMemberInfo()
  }, [visible, member])

  const getMemberInfo = async () => {
    form.resetFields()
    const res = await getmemberDetail({
      memberUserId: member.userId,
      statisticBegin: Number(defaultRangePickerValue[0].format('YYYYMMDD')),
      statisticEnd: Number(defaultRangePickerValue[1].format('YYYYMMDD')),
    })
    setOverview(res.data)
  }

  // 載入子頁資料
  const load = async (_view = view, p = page) => {
    if (!member) return
    setLoading(true)
    const v = form.getFieldsValue()
    const dateFrom = v.range?.[0]?.format?.('YYYY-MM-DD')
    const dateTo = v.range?.[1]?.format?.('YYYY-MM-DD')

    try {
      if (_view === 'proxy') {
        const res = await getAgentRechargHistory({
          current: p,
          size: DEFAULT_PAGE_SIZE,
          memberUserId: member.userId,
          statisticBegin: Number(defaultRangePickerValue[0].format('YYYYMMDD')),
          statisticEnd: Number(defaultRangePickerValue[1].format('YYYYMMDD')),
        })
        setProxyRows(res.data.records)
        setTotal(res.data.total)
      } else if (_view === 'withdraw') {
        const res = await getWithdrawalHistory({
          current: p,
          size: DEFAULT_PAGE_SIZE,
          memberUserId: member.userId,
          statisticBegin: Number(defaultRangePickerValue[0].format('YYYYMMDD')),
          statisticEnd: Number(defaultRangePickerValue[1].format('YYYYMMDD')),
        })
        setWithdrawRows(res.data.records)
        setTotal(res.data.total)
      } else if (_view === 'recharge') {
        const res = await getRechargHistory({
          current: p,
          size: DEFAULT_PAGE_SIZE,
          memberUserId: member.userId,
          statisticBegin: Number(defaultRangePickerValue[0].format('YYYYMMDD')),
          statisticEnd: Number(defaultRangePickerValue[1].format('YYYYMMDD')),
        })
        setRechargeRows(res.data.records)
        setTotal(res.data.total)
      } else if (_view === 'winloss') {
        const res = await getOrders({
          current: p,
          size: DEFAULT_PAGE_SIZE,
          userId: member.userId,
          startTime: defaultRangePickerValue[0].valueOf(),
          endTime: defaultRangePickerValue[1].valueOf(),
          searchTimeType: 1,
        })
        setWinLossRows(res.data.records)
        setTotal(res.data.total)
      } else if (_view === 'orderCount') {
        const res = await getBetHistory({
          current: p,
          size: DEFAULT_PAGE_SIZE,
          memberUserId: member.userId,
          statisticBegin: Number(defaultRangePickerValue[0].format('YYYYMMDD')),
          statisticEnd: Number(defaultRangePickerValue[1].format('YYYYMMDD')),
        })
        setOrderCountRows(res.data)
        setTotal(0)
      }
    } finally {
      setLoading(false)
    }
  }

  // 上半部灰底
  const header = (
    <div className={styles.headerCard}>
      <div className={styles.headerMeta}>
        <div>
          會員帳號：<b>{overview?.userName}</b>
        </div>
        <div>
          註冊時間：{dayjs(overview?.createTime).format('YYYY-MM-DD HH:mm:ss')}
        </div>
        <div>
          最近登入：{dayjs(overview?.loginTime).format('YYYY-MM-DD HH:mm:ss')}
        </div>
        <div>
          <Text style={{ color: '#0a0' }}>✓ 有效會員</Text>
          <Text style={{ color: '#0a0' }}>✓ 綁定銀行卡</Text>
          <Text style={{ color: '#0a0' }}>✓ 已綁定手機號</Text>
        </div>
      </div>
      <div>
        <Button type="primary" onClick={() => setProxyVisible(true)}>
          代充
        </Button>
      </div>
    </div>
  )

  // 概覽（下半部）
  const overviewGrid = (
    <div className={styles.overviewGrid}>
      {[
        { label: '首存金額', value: overview?.firstRechargeAmount ?? 0 },
        {
          label: '輸贏',
          value: overview?.profitAmount ?? 0,
          link: 'winloss' as const,
          valueColor: (v: number) =>
            v < 0 ? '#0a0' : v > 0 ? '#a00' : undefined,
        },
        {
          label: '代充金額',
          value: overview?.insteadRechargeAmount ?? 0,
          link: 'proxy' as const,
        },
        {
          label: '充值金額',
          value: overview?.rechargeAmount ?? 0,
          link: 'recharge' as const,
        },
        {
          label: '提現金額',
          value: overview?.withdrawAmount ?? 0,
          link: 'withdraw' as const,
        },
        {
          label: '紅利',
          value: overview?.dividend ?? 0,
        },
        {
          label: '返水',
          value: overview?.rebate ?? 0,
        },
        {
          label: '投注金額',
          value: overview?.betAmount ?? 0,
          link: 'winloss' as const,
        },
        {
          label: '下注單數',
          value: overview?.betCount ?? 0,
          link: 'orderCount' as const,
        },
        {
          label: '註冊設備',
          value: overview?.device ?? 0,
        },
        {
          label: '註冊域名備註',
          value: overview?.fromLink ?? 0,
        },
      ].map((it, idx) => (
        <div key={idx} className={styles.itemRow}>
          <span className={styles.itemLabel}>{it.label}</span>
          <span
            className={styles.itemValue}
            style={
              it.valueColor
                ? { color: it.valueColor(Number(it.value)) }
                : undefined
            }
          >
            {it.value?.toLocaleString?.() ?? it.value}
          </span>
          {it.link && (
            <a
              className={styles.more}
              onClick={() => {
                setView(it.link)
                setPage(1)
                form.resetFields()
                load(it.link, 1)
              }}
            >
              &gt;
            </a>
          )}
        </div>
      ))}
    </div>
  )

  // 代充記錄
  const proxyCols = [
    {
      title: '操作時間',
      dataIndex: 'createTime',
      render: (v) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
    },
    { title: '代充金額', dataIndex: 'amount', render: (v) => amountFilter(v) },
    { title: '單號', dataIndex: 'number' },
    { title: '備註', dataIndex: 'remark' },
    {
      title: '狀態',
      dataIndex: 'status',
      render: () => <Tag color="red">成功</Tag>,
    },
  ]

  // 提現記錄
  const withdrawCols = [
    {
      title: '交易時間',
      dataIndex: 'createTime',
      render: (v) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
    },
    { title: '金額', dataIndex: 'amount', render: (v) => amountFilter(v) },
    {
      title: '狀態',
      dataIndex: 'status',
    },
  ]

  // 充值記錄
  const rechargeCols = [
    {
      title: '充值時間',
      dataIndex: 'createTime',
      render: (v) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
    },
    { title: '金額', dataIndex: 'amount', render: (v) => amountFilter(v) },
    {
      title: '狀態',
      dataIndex: 'status',
    },
  ]

  // 會員輸贏詳情
  const winlossCols = [
    {
      title: '投注時間',
      dataIndex: 'transactionTime',
      render: (v) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
    },
    { title: '遊戲類型', dataIndex: 'gameType' },
    { title: '投注金額', dataIndex: 'betAmount' },
    { title: '有效注金', dataIndex: 'validBetAmount' },
    {
      title: '輸贏',
      dataIndex: 'settlementProfit',
      render: (v: number) => (
        <Text style={{ color: v < 0 ? '#0a0' : v > 0 ? '#a00' : undefined }}>
          {v}
        </Text>
      ),
    },
  ]

  // 下注單數
  const orderCountCols = [
    { title: '遊戲名稱', dataIndex: 'gameName' },
    { title: '下注單數', dataIndex: 'betCount' },
  ]

  // 子頁（下半部）
  const subView = (
    <>
      {view === 'proxy' && (
        <Table
          rowKey="orderNo"
          loading={loading}
          columns={proxyCols as any}
          data={proxyRows}
          pagination={{
            current: page,
            pageSize: DEFAULT_PAGE_SIZE,
            total,
            onChange: (p) => {
              setPage(p)
              load('proxy', p)
            },
          }}
        />
      )}
      {view === 'withdraw' && (
        <Table
          rowKey="id"
          loading={loading}
          columns={withdrawCols as any}
          data={withdrawRows}
          pagination={{
            current: page,
            pageSize: DEFAULT_PAGE_SIZE,
            total,
            onChange: (p) => {
              setPage(p)
              load('withdraw', p)
            },
          }}
        />
      )}
      {view === 'recharge' && (
        <Table
          rowKey="id"
          loading={loading}
          columns={rechargeCols as any}
          data={rechargeRows}
          pagination={{
            current: page,
            pageSize: DEFAULT_PAGE_SIZE,
            total,
            onChange: (p) => {
              setPage(p)
              load('recharge', p)
            },
          }}
        />
      )}
      {view === 'winloss' && (
        <Table
          rowKey={(r) => `${r.time}-${r.gameType}-${r.betAmount}`}
          loading={loading}
          columns={winlossCols as any}
          data={winLossRows}
          pagination={{
            current: page,
            pageSize: DEFAULT_PAGE_SIZE,
            total,
            onChange: (p) => {
              setPage(p)
              load('winloss', p)
            },
          }}
        />
      )}
      {view === 'orderCount' && (
        <Table
          rowKey="gameName"
          loading={loading}
          columns={orderCountCols as any}
          data={orderCountRows}
          pagination={false}
        />
      )}
    </>
  )

  return (
    <>
      <Modal
        visible={visible}
        onCancel={onClose}
        onOk={onClose}
        title={TITLE_MAP[view]}
        style={{ width: 980 }}
        footer={null}
        maskClosable={false}
        unmountOnExit={false}
      >
        {view !== 'overview' && (
          <Space align="center">
            <Button
              type="text"
              icon={<IconLeft />}
              onClick={() => setView('overview')}
            >
              返回
            </Button>
          </Space>
        )}
        {header}
        <Divider style={{ margin: '12px 0' }} />
        {view === 'overview' ? overviewGrid : subView}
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
