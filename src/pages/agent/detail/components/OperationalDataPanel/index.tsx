import React, { useState } from 'react'
import { Card, Typography } from '@arco-design/web-react'
import styles from './index.module.less'
import {
  TabSelector,
  DataItem,
  SectionTitle,
  DataGrid,
  PanelTitle,
} from '../shared'

const { Title } = Typography

interface OperationalData {
  memberCounts: {
    newRegistered: {
      today: number
      yesterday: number
      thisMonth: number
      lastMonth: number
    }
    betting: {
      today: number
      yesterday: number
      thisMonth: number
      lastMonth: number
    }
    firstDeposit: {
      today: number
      yesterday: number
      thisMonth: number
      lastMonth: number
    }
    recharge: {
      today: number
      yesterday: number
      thisMonth: number
      lastMonth: number
    }
    proxyRecharge: {
      today: number
      yesterday: number
      thisMonth: number
      lastMonth: number
    }
  }
  financialData: {
    totalProfit: {
      today: number
      yesterday: number
      thisMonth: number
      lastMonth: number
    }
    bettingAmount: {
      today: number
      yesterday: number
      thisMonth: number
      lastMonth: number
    }
    firstDepositAmount: {
      today: number
      yesterday: number
      thisMonth: number
      lastMonth: number
    }
    rechargeAmount: {
      today: number
      yesterday: number
      thisMonth: number
      lastMonth: number
    }
    proxyRechargeAmount: {
      today: number
      yesterday: number
      thisMonth: number
      lastMonth: number
    }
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

  // 根据当前选中的标签获取对应的标签文本
  const getLabelTexts = () => {
    if (activeTab === 'today') {
      return { first: '今日', second: '昨日' }
    } else {
      return { first: '本月', second: '上月' }
    }
  }

  // 根据当前选中的标签获取对应的数据字段
  const getDataFields = () => {
    if (activeTab === 'today') {
      return { first: 'today', second: 'yesterday' }
    } else {
      return { first: 'thisMonth', second: 'lastMonth' }
    }
  }

  const labelTexts = getLabelTexts()
  const dataFields = getDataFields()

  return (
    <Card className={styles.operationalDataPanel} style={{ marginBottom: 20 }}>
      <div className={styles.panelHeader}>
        <PanelTitle
          title="运营数据"
          showInfoIcon
          tooltipContent={`运营数据帮助
1.总盈利：本账号时间段内的投注输赢金额；
2.下注会员数：时间段内有投注行为的会员数；
3.下注金额：会员真实下注包含已取消、和局、无效、有效订单数量；
4.首存会员数：第一次充值的会员数，包括充值和代充；
5.首存金额：时间段内会员第一次充值的总金额，包括充值和代充；
6.充值会员数：只统计会员自己充值的人数；
7.充值金额：只统计会员自己充值的金额；
8.代充会员数：只统计会员通过代理代充渠道的人数；
9.代充金额：只统计会员通过代理代充渠道的充值金额；`}
        />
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
              <div className={styles.gridPlaceholderToday}>
                {labelTexts.first}
              </div>
              <div>{labelTexts.second}</div>
            </div>
            <DataItem
              label="新注册会员数"
              todayValue={data.memberCounts.newRegistered[dataFields.first]}
              yesterdayValue={
                data.memberCounts.newRegistered[dataFields.second]
              }
            />
            <DataItem
              label="下注会员数"
              todayValue={data.memberCounts.betting[dataFields.first]}
              yesterdayValue={data.memberCounts.betting[dataFields.second]}
            />
            <DataItem
              label="首存会员数"
              todayValue={data.memberCounts.firstDeposit[dataFields.first]}
              yesterdayValue={data.memberCounts.firstDeposit[dataFields.second]}
            />
            <DataItem
              label="充值会员数"
              todayValue={data.memberCounts.recharge[dataFields.first]}
              yesterdayValue={data.memberCounts.recharge[dataFields.second]}
            />
            <DataItem
              label="代充会员数"
              todayValue={data.memberCounts.proxyRecharge[dataFields.first]}
              yesterdayValue={
                data.memberCounts.proxyRecharge[dataFields.second]
              }
            />
          </DataGrid>
        </div>

        {/* 财务数据行 */}
        <div className={styles.dataSection}>
          {/* <SectionTitle title="财务数据" /> */}
          <DataGrid>
            <div className={styles.gridPlaceholder}>
              <div className={styles.gridPlaceholderToday}>
                {labelTexts.first}
              </div>
              <div>{labelTexts.second}</div>
            </div>
            <DataItem
              label="总盈利"
              todayValue={data.financialData.totalProfit[dataFields.first]}
              yesterdayValue={data.financialData.totalProfit[dataFields.second]}
              todayColor={getNumberColor(
                data.financialData.totalProfit[dataFields.first],
                '#1890ff'
              )}
              yesterdayColor={getNumberColor(
                data.financialData.totalProfit[dataFields.second]
              )}
              showAsMoney
              showSymbol
            />
            <DataItem
              label="下注金额"
              todayValue={data.financialData.bettingAmount[dataFields.first]}
              yesterdayValue={
                data.financialData.bettingAmount[dataFields.second]
              }
              showAsMoney
            />
            <DataItem
              label="首存金额"
              todayValue={
                data.financialData.firstDepositAmount[dataFields.first]
              }
              yesterdayValue={
                data.financialData.firstDepositAmount[dataFields.second]
              }
              showAsMoney
            />
            <DataItem
              label="充值金额"
              todayValue={data.financialData.rechargeAmount[dataFields.first]}
              yesterdayValue={
                data.financialData.rechargeAmount[dataFields.second]
              }
              showAsMoney
            />
            <DataItem
              label="代充金额"
              todayValue={
                data.financialData.proxyRechargeAmount[dataFields.first]
              }
              yesterdayValue={
                data.financialData.proxyRechargeAmount[dataFields.second]
              }
              showAsMoney
            />
          </DataGrid>
        </div>
      </div>
    </Card>
  )
}

export default OperationalDataPanel
