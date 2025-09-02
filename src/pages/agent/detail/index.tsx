import React, { useEffect, useState, useCallback, useMemo } from 'react'
import { useRequest } from 'ahooks'
import { Layout, Spin } from '@arco-design/web-react'
import Row from '@arco-design/web-react/es/Grid/row'
import Col from '@arco-design/web-react/es/Grid/col'
import styles from './styles/dashboard.module.less'

// 导入API和类型
import { getMemberManagement } from './api'
import { DashboardData } from './api/types'
import { getAgentMessageList, getHasRead } from '@/components/MessageBox/api'
import MessageModal, { MessageModalProps } from '@/components/MessageBox/modal'

// 导入新创建的组件
import {
  TopInfoBar,
  CommissionPanel,
  OperationalDataPanel,
  RealTimeBroadcastPanel,
  GameDataSummaryPanel,
} from './components'
import { CommissionData } from './components/CommissionPanel'

const { Content } = Layout

export default function Page() {
  // API数据状态
  // const [dashBoredData, setDashBoredData] = useState<DashboardData | null>(null)
  const [messageModalData, setMessageModalData] =
    useState<MessageModalProps | null>()
  // const [isLoading, setIsLoading] = useState(true)

  const {
    data: dashBoredData,
    loading,
    refresh: refreshDashBoredData,
  } = useRequest(
    async () => {
      const response = await getMemberManagement()
      return response.data
    },
    {
      refreshDeps: [],
    }
  )

  const commissionData: CommissionData = useMemo(() => {
    const commissionOverviewThisMonth =
      dashBoredData?.commissionOverviewThisMonth
    const commissionOverviewLastMonth =
      dashBoredData?.commissionOverviewLastMonth

    if (!commissionOverviewThisMonth || !commissionOverviewLastMonth) {
      return {
        commissionRate: 0,
        lastMonthDeduction: 0,
        monthBeforeLastDeduction: 0,
        totalProfit: { thisMonth: 0, lastMonth: 0 },
        netProfit: { thisMonth: 0, lastMonth: 0 },
        bonus: { thisMonth: 0, lastMonth: 0 },
        estimatedCommission: { thisMonth: 0, lastMonth: 0 },
        platformFee: { thisMonth: 0, lastMonth: 0 },
        depositWithdrawFee: { thisMonth: 0, lastMonth: 0 },
        rebate: { thisMonth: 0, lastMonth: 0 },
      }
    }
    const param = {
      commissionRate: commissionOverviewLastMonth?.commissionRate || 0,
      lastMonthDeduction: commissionOverviewThisMonth?.deductLastMonth || 0,
      monthBeforeLastDeduction:
        commissionOverviewLastMonth?.deductLastMonth || 0,
      // 总盈利
      totalProfit: {
        thisMonth: commissionOverviewThisMonth.totalProfit || 0,
        lastMonth: commissionOverviewLastMonth.totalProfit || 0,
      },
      // 净盈利
      netProfit: {
        thisMonth: commissionOverviewThisMonth.netProfit || 0,
        lastMonth: commissionOverviewLastMonth.netProfit || 0,
      },
      // 红利
      bonus: {
        thisMonth: commissionOverviewThisMonth.dividend || 0,
        lastMonth: commissionOverviewLastMonth.dividend || 0,
      },
      // 预计会员佣金
      estimatedCommission: {
        thisMonth: commissionOverviewThisMonth.commission || 0,
        lastMonth: commissionOverviewLastMonth.commission || 0,
      },
      // 平台费
      platformFee: {
        thisMonth: commissionOverviewThisMonth.platformFee || 0,
        lastMonth: commissionOverviewLastMonth.platformFee || 0,
      },
      // 存提手续费
      depositWithdrawFee: {
        thisMonth: commissionOverviewThisMonth.rechargeWithdrawFee || 0,
        lastMonth: commissionOverviewLastMonth.rechargeWithdrawFee || 0,
      },
      // 返水
      rebate: {
        thisMonth: commissionOverviewThisMonth.rebate || 0,
        lastMonth: commissionOverviewLastMonth.rebate || 0,
      },
    }
    return param
  }, [dashBoredData])

  const operationalData = useMemo(() => {
    const dataOverviewToday = dashBoredData?.dataOverviewToday
    const dataOverviewYesterday = dashBoredData?.dataOverviewYesterday
    const dataOverviewThisMonth = dashBoredData?.dataOverviewThisMonday
    const dataOverviewLastMonth = dashBoredData?.dataOverviewLastMonday

    if (
      !dataOverviewToday ||
      !dataOverviewYesterday ||
      !dataOverviewThisMonth ||
      !dataOverviewLastMonth
    ) {
      return {}
    }

    const param = {
      memberCounts: {
        newRegistered: {
          today: dataOverviewToday.newMembers || 0,
          yesterday: dataOverviewYesterday.newMembers || 0,
          thisMonth: dataOverviewThisMonth.newMembers || 0,
          lastMonth: dataOverviewLastMonth.newMembers || 0,
        },
        betting: {
          today: dataOverviewToday.betMemberCount || 0,
          yesterday: dataOverviewYesterday.betMemberCount || 0,
          thisMonth: dataOverviewThisMonth.betMemberCount || 0,
          lastMonth: dataOverviewLastMonth.betMemberCount || 0,
        },
        firstDeposit: {
          today: dataOverviewToday.firstRechargeMemberCount || 0,
          yesterday: dataOverviewYesterday.firstRechargeMemberCount || 0,
          thisMonth: dataOverviewThisMonth.firstRechargeMemberCount || 0,
          lastMonth: dataOverviewLastMonth.firstRechargeMemberCount || 0,
        },
        recharge: {
          today: dataOverviewToday.rechargeCount || 0,
          yesterday: dataOverviewYesterday.rechargeCount || 0,
          thisMonth: dataOverviewThisMonth.rechargeCount || 0,
          lastMonth: dataOverviewLastMonth.rechargeCount || 0,
        },
        proxyRecharge: {
          today: dataOverviewToday.insteadRechargeCount || 0,
          yesterday: dataOverviewYesterday.insteadRechargeCount || 0,
          thisMonth: dataOverviewThisMonth.insteadRechargeCount || 0,
          lastMonth: dataOverviewLastMonth.insteadRechargeCount || 0,
        },
      },
      financialData: {
        totalProfit: {
          today: dataOverviewToday.companyProfit || 0,
          yesterday: dataOverviewYesterday.companyProfit || 0,
          thisMonth: dataOverviewThisMonth.companyProfit || 0,
          lastMonth: dataOverviewLastMonth.companyProfit || 0,
        },
        bettingAmount: {
          today: dataOverviewToday.betAmount || 0,
          yesterday: dataOverviewYesterday.betAmount || 0,
          thisMonth: dataOverviewThisMonth.betAmount || 0,
          lastMonth: dataOverviewLastMonth.betAmount || 0,
        },
        firstDepositAmount: {
          today: dataOverviewToday.firstRechargeMemberAmount || 0,
          yesterday: dataOverviewYesterday.firstRechargeMemberAmount || 0,
          thisMonth: dataOverviewThisMonth.firstRechargeMemberAmount || 0,
          lastMonth: dataOverviewLastMonth.firstRechargeMemberAmount || 0,
        },
        rechargeAmount: {
          today: dataOverviewToday.rechargeAmount || 0,
          yesterday: dataOverviewYesterday.rechargeAmount || 0,
          thisMonth: dataOverviewThisMonth.rechargeAmount || 0,
          lastMonth: dataOverviewLastMonth.rechargeAmount || 0,
        },
        proxyRechargeAmount: {
          today: dataOverviewToday.insteadRecharge || 0,
          yesterday: dataOverviewYesterday.insteadRecharge || 0,
          thisMonth: dataOverviewThisMonth.insteadRecharge || 0,
          lastMonth: dataOverviewLastMonth.insteadRecharge || 0,
        },
      },
    }
    return param
  }, [dashBoredData])

  // 获取消息数据
  const { data: messageData, refresh: refreshMessage } = useRequest(
    async () => {
      const res = await getAgentMessageList({
        current: 1,
        size: 1,
        messageType: 1,
      })
      return res.data
    },
    {
      loadingDelay: 100,
    }
  )

  // useEffect(() => {
  //   fetchDashBoredData()
  // }, [])

  useEffect(() => {
    if (messageData?.records?.[0]?.status === 1) {
      setMessageModalData({
        visiable: true,
        title: messageData.records[0].title,
        message: messageData.records[0].message,
        createTime: messageData.records[0].createTime,
        onSubmitModal: handleModalSubmit,
        onCancelModal: handleModalCancel,
      })
    }
  }, [messageData])

  // 关闭弹窗
  const handleModalCancel = useCallback(() => {
    setMessageModalData({
      ...messageModalData,
      visiable: false,
    })
  }, [messageModalData])

  // 提交弹窗
  const handleModalSubmit = useCallback(async () => {
    if (messageData?.records?.[0]?.id) {
      await getHasRead({ id: messageData.records[0].id, messageType: 1 })
      refreshMessage()
    }
    handleModalCancel()
  }, [messageData, refreshMessage, handleModalCancel])

  // 如果正在加载，显示加载状态
  if (loading) {
    return (
      <Layout className={styles['dashboard-layout']}>
        <Content style={{ padding: '20px', textAlign: 'center' }}>
          <Spin size={40} />
        </Content>
      </Layout>
    )
  }

  const broadcastData = {
    newMemberRegistration: [
      {
        memberAccount: 'max001',
        domainRemark: '推广链接备注',
        registrationTime: '2025-06-22 13:11:00',
      },
      {
        memberAccount: 'max002',
        domainRemark: '推广链接备注',
        registrationTime: '2025-06-22 13:10:00',
      },
      {
        memberAccount: 'max003',
        domainRemark: '推广链接备注',
        registrationTime: '2025-06-22 13:09:00',
      },
    ],
    memberRecharge: [],
    memberFirstDeposit: [],
  }

  // 游戏数据 - 基于实际API数据
  const gameData = {
    today: dashBoredData?.gameDatasToday?.map((game) => ({
      name: game.name,
      validBet: game.validBetAmount,
      platformWinLoss: game.profit,
    })) || [
      { name: '赢点体育', validBet: 888888, platformWinLoss: 50000 },
      { name: 'DB体育', validBet: 888888, platformWinLoss: 40000 },
      { name: 'Saba体育', validBet: 888888, platformWinLoss: -50 },
      { name: 'IM体育', validBet: 888888, platformWinLoss: -60 },
      { name: 'PLAYTECH真人', validBet: 888888, platformWinLoss: -170 },
    ],
    yesterday: dashBoredData?.gameDatasYesterday?.map((game) => ({
      name: game.name,
      validBet: game.validBetAmount,
      platformWinLoss: game.profit,
    })) || [
      { name: '赢点体育', validBet: 666666, platformWinLoss: 30000 },
      { name: 'DB体育', validBet: 666666, platformWinLoss: 20000 },
    ],
    thisMonth: dashBoredData?.gameDatasThisMonth?.map((game) => ({
      name: game.name,
      validBet: game.validBetAmount,
      platformWinLoss: game.profit,
    })) || [
      { name: '赢点体育', validBet: 999999, platformWinLoss: 100000 },
      { name: 'DB体育', validBet: 999999, platformWinLoss: 80000 },
    ],
  }

  return (
    <Layout className={styles['dashboard-layout']}>
      <Content style={{ padding: '20px' }}>
        {/* 顶部信息栏 */}
        <TopInfoBar remainingDays={19} commissionDeadline="2025-08-31" />

        {/* 运营数据和实时播报 */}
        <Row gutter={[20, 20]}>
          <Col span={14}>
            {/* 本月会员佣金面板 */}
            <CommissionPanel data={commissionData} />
            <OperationalDataPanel data={operationalData} />
          </Col>
          <Col span={10}>
            <RealTimeBroadcastPanel data={broadcastData} />
          </Col>
        </Row>

        {/* 游戏数据汇总 */}
        {/* <GameDataSummaryPanel data={gameData} /> */}

        {/* 消息弹窗 */}
        <MessageModal
          visiable={messageModalData?.visiable}
          {...messageModalData}
          onSubmitModal={handleModalSubmit}
          onCancelModal={handleModalCancel}
        />
      </Content>
    </Layout>
  )
}
