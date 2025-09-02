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
import WithdrawModal from '../recharge-withdraw/withdraw'
import RechargeModal from '../recharge-withdraw/recharge'

const { Content } = Layout

export default function Page() {
  // API数据状态
  // const [dashBoredData, setDashBoredData] = useState<DashboardData | null>(null)
  const [messageModalData, setMessageModalData] =
    useState<MessageModalProps | null>()
  const [withdrawVisible, setWithdrawVisible] = useState(false)
  const [rechargeVisible, setRechargeVisible] = useState(false)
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
    const dataOverviewThisMonth = dashBoredData?.dataOverviewThisMonth
    const dataOverviewLastMonth = dashBoredData?.dataOverviewLastMonth

    if (
      !dataOverviewToday ||
      !dataOverviewYesterday ||
      !dataOverviewThisMonth ||
      !dataOverviewLastMonth
    ) {
      return {
        memberCounts: {
          newRegistered: { today: 0, yesterday: 0, thisMonth: 0, lastMonth: 0 },
          betting: { today: 0, yesterday: 0, thisMonth: 0, lastMonth: 0 },
          firstDeposit: { today: 0, yesterday: 0, thisMonth: 0, lastMonth: 0 },
          recharge: { today: 0, yesterday: 0, thisMonth: 0, lastMonth: 0 },
          proxyRecharge: { today: 0, yesterday: 0, thisMonth: 0, lastMonth: 0 },
        },
        financialData: {
          totalProfit: { today: 0, yesterday: 0, thisMonth: 0, lastMonth: 0 },
          bettingAmount: { today: 0, yesterday: 0, thisMonth: 0, lastMonth: 0 },
          firstDepositAmount: {
            today: 0,
            yesterday: 0,
            thisMonth: 0,
            lastMonth: 0,
          },
          rechargeAmount: {
            today: 0,
            yesterday: 0,
            thisMonth: 0,
            lastMonth: 0,
          },
          proxyRechargeAmount: {
            today: 0,
            yesterday: 0,
            thisMonth: 0,
            lastMonth: 0,
          },
        },
      }
    }

    const param = {
      memberCounts: {
        newRegistered: {
          today: Number(dataOverviewToday.newMembers) || 0,
          yesterday: Number(dataOverviewYesterday.newMembers) || 0,
          thisMonth: Number(dataOverviewThisMonth.newMembers) || 0,
          lastMonth: Number(dataOverviewLastMonth.newMembers) || 0,
        },
        betting: {
          today: Number(dataOverviewToday.betMemberCount) || 0,
          yesterday: Number(dataOverviewYesterday.betMemberCount) || 0,
          thisMonth: Number(dataOverviewThisMonth.betMemberCount) || 0,
          lastMonth: Number(dataOverviewLastMonth.betMemberCount) || 0,
        },
        firstDeposit: {
          today: Number(dataOverviewToday.firstRechargeMemberCount) || 0,
          yesterday:
            Number(dataOverviewYesterday.firstRechargeMemberCount) || 0,
          thisMonth:
            Number(dataOverviewThisMonth.firstRechargeMemberCount) || 0,
          lastMonth:
            Number(dataOverviewLastMonth.firstRechargeMemberCount) || 0,
        },
        recharge: {
          today: Number(dataOverviewToday.rechargeCount) || 0,
          yesterday: Number(dataOverviewYesterday.rechargeCount) || 0,
          thisMonth: Number(dataOverviewThisMonth.rechargeCount) || 0,
          lastMonth: Number(dataOverviewLastMonth.rechargeCount) || 0,
        },
        proxyRecharge: {
          today: Number(dataOverviewToday.insteadRechargeCount) || 0,
          yesterday: Number(dataOverviewYesterday.insteadRechargeCount) || 0,
          thisMonth: Number(dataOverviewThisMonth.insteadRechargeCount) || 0,
          lastMonth: Number(dataOverviewLastMonth.insteadRechargeCount) || 0,
        },
      },
      financialData: {
        totalProfit: {
          today: Number(dataOverviewToday.companyProfit) || 0,
          yesterday: Number(dataOverviewYesterday.companyProfit) || 0,
          thisMonth: Number(dataOverviewThisMonth.companyProfit) || 0,
          lastMonth: Number(dataOverviewLastMonth.companyProfit) || 0,
        },
        bettingAmount: {
          today: Number(dataOverviewToday.betAmount) || 0,
          yesterday: Number(dataOverviewYesterday.betAmount) || 0,
          thisMonth: Number(dataOverviewThisMonth.betAmount) || 0,
          lastMonth: Number(dataOverviewLastMonth.betAmount) || 0,
        },
        firstDepositAmount: {
          today: Number(dataOverviewToday.firstRechargeMemberAmount) || 0,
          yesterday:
            Number(dataOverviewYesterday.firstRechargeMemberAmount) || 0,
          thisMonth:
            Number(dataOverviewThisMonth.firstRechargeMemberAmount) || 0,
          lastMonth:
            Number(dataOverviewLastMonth.firstRechargeMemberAmount) || 0,
        },
        rechargeAmount: {
          today: Number(dataOverviewToday.rechargeAmount) || 0,
          yesterday: Number(dataOverviewYesterday.rechargeAmount) || 0,
          thisMonth: Number(dataOverviewThisMonth.rechargeAmount) || 0,
          lastMonth: Number(dataOverviewLastMonth.rechargeAmount) || 0,
        },
        proxyRechargeAmount: {
          today: Number(dataOverviewToday.insteadRecharge) || 0,
          yesterday: Number(dataOverviewYesterday.insteadRecharge) || 0,
          thisMonth: Number(dataOverviewThisMonth.insteadRecharge) || 0,
          lastMonth: Number(dataOverviewLastMonth.insteadRecharge) || 0,
        },
      },
    }
    return param
  }, [dashBoredData])

  const topBarData = useMemo(() => {
    const todayMemberProfile = dashBoredData?.todayMemberProfile
    const dataOverviewThisMonth = dashBoredData?.dataOverviewThisMonth
    if (!todayMemberProfile || !dataOverviewThisMonth) {
      return {
        activeMembersThisMonth: 0,
        rechargeMembersThisMonth: 0,
      }
    }
    const param = {
      activeMembersThisMonth: Number(todayMemberProfile?.activeMembers) || 0,
      rechargeMembersThisMonth:
        Number(dataOverviewThisMonth?.rechargeCount) || 0,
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
        <TopInfoBar
          historicalRechargeMembers={topBarData.rechargeMembersThisMonth}
          thisMonthActiveMembers={topBarData.activeMembersThisMonth}
          onRecharge={() => setRechargeVisible(true)}
          onWithdraw={() => setWithdrawVisible(true)}
        />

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
        <GameDataSummaryPanel data={gameData} />

        {/* 消息弹窗 */}
        <MessageModal
          visiable={messageModalData?.visiable}
          {...messageModalData}
          onSubmitModal={handleModalSubmit}
          onCancelModal={handleModalCancel}
        />
        <WithdrawModal
          visible={withdrawVisible}
          onCancelModal={() => setWithdrawVisible(false)}
        />
        <RechargeModal
          visible={rechargeVisible}
          onCancelModal={() => setRechargeVisible(false)}
        />
      </Content>
    </Layout>
  )
}
