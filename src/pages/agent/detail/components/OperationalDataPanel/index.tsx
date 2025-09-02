import React, { useState } from 'react'
import { Card, Typography } from '@arco-design/web-react'
import styles from './index.module.less'
import { TabSelector, DataItem, SectionTitle, DataGrid } from '../shared'

const { Title } = Typography

interface OperationalData {
  memberCounts: {
    newRegistered: { today: number; yesterday: number }
    betting: { today: number; yesterday: number }
    firstDeposit: { today: number; yesterday: number }
    recharge: { today: number; yesterday: number }
    proxyRecharge: { today: number; yesterday: number }
  }
  financialData: {
    totalProfit: { today: number; yesterday: number }
    bettingAmount: { today: number; yesterday: number }
    firstDepositAmount: { today: number; yesterday: number }
    rechargeAmount: { today: number; yesterday: number }
    proxyRechargeAmount: { today: number; yesterday: number }
  }
}

interface OperationalDataPanelProps {
  data: OperationalData
}

const OperationalDataPanel: React.FC<OperationalDataPanelProps> = ({
  data,
}) => {
  const [activeTab, setActiveTab] = useState('today')

  const tabOptions = [
    { key: 'today', title: '今天' },
    { key: 'thisMonth', title: '本月' },
  ]

  const getNumberColor = (num: number, defaultColor: string = '#000') => {
    if (num === 0) return defaultColor
    return num > 0 ? '#ff4d4f' : '#52c41a'
  }

  return (
    <Card className={styles.operationalDataPanel} style={{ marginBottom: 20 }}>
      <div className={styles.panelHeader}>
        <Title heading={4}>运营数据</Title>
        <TabSelector
          activeTab={activeTab}
          onChange={setActiveTab}
          options={tabOptions}
          className={styles.tabSelector}
        />
      </div>

      <div className={styles.dataContent}>
        {/* 会员数据行 */}
        <div
          className={styles.dataSection}
          style={{ borderBottom: '1px solid #000' }}
        >
          {/* <SectionTitle title="会员数据" /> */}

          <DataGrid>
            <div className={styles.gridPlaceholder}>
              <div className={styles.gridPlaceholderToday}>昨日</div>
              <div>今日</div>
            </div>
            <DataItem
              label="新注册会员数"
              todayValue={data.memberCounts.newRegistered.today}
              yesterdayValue={data.memberCounts.newRegistered.yesterday}
            />
            <DataItem
              label="下注会员数"
              todayValue={data.memberCounts.betting.today}
              yesterdayValue={data.memberCounts.betting.yesterday}
            />
            <DataItem
              label="首存会员数"
              todayValue={data.memberCounts.firstDeposit.today}
              yesterdayValue={data.memberCounts.firstDeposit.yesterday}
            />
            <DataItem
              label="充值会员数"
              todayValue={data.memberCounts.recharge.today}
              yesterdayValue={data.memberCounts.recharge.yesterday}
            />
            <DataItem
              label="代充会员数"
              todayValue={data.memberCounts.proxyRecharge.today}
              yesterdayValue={data.memberCounts.proxyRecharge.yesterday}
            />
          </DataGrid>
        </div>

        {/* 财务数据行 */}
        <div className={styles.dataSection}>
          {/* <SectionTitle title="财务数据" /> */}
          <DataGrid>
            <div className={styles.gridPlaceholder}>
              <div className={styles.gridPlaceholderToday}>昨日</div>
              <div>今日</div>
            </div>
            <DataItem
              label="总盈利"
              todayValue={data.financialData.totalProfit.today}
              yesterdayValue={data.financialData.totalProfit.yesterday}
              todayColor={getNumberColor(
                data.financialData.totalProfit.today,
                '#1890ff'
              )}
              yesterdayColor={getNumberColor(
                data.financialData.totalProfit.yesterday
              )}
            />
            <DataItem
              label="下注金额"
              todayValue={data.financialData.bettingAmount.today}
              yesterdayValue={data.financialData.bettingAmount.yesterday}
            />
            <DataItem
              label="首存金额"
              todayValue={data.financialData.firstDepositAmount.today}
              yesterdayValue={data.financialData.firstDepositAmount.yesterday}
            />
            <DataItem
              label="充值金额"
              todayValue={data.financialData.rechargeAmount.today}
              yesterdayValue={data.financialData.rechargeAmount.yesterday}
            />
            <DataItem
              label="代充金额"
              todayValue={data.financialData.proxyRechargeAmount.today}
              yesterdayValue={data.financialData.proxyRechargeAmount.yesterday}
            />
          </DataGrid>
        </div>
      </div>
    </Card>
  )
}

export default OperationalDataPanel
