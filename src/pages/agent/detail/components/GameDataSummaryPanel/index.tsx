import React, { useState } from 'react'
import { Card, Typography, Tabs, Table, Button } from '@arco-design/web-react'
import styles from './index.module.less'
import { PanelTitle } from '../shared'
import { amountFilter } from '@/utils/common'

const { Title } = Typography
const TabPane = Tabs.TabPane

enum TabKey {
  TODAY = 'today',
  YESTERDAY = 'yesterday',
  THIS_MONTH = 'thisMonth',
}

interface GameData {
  name: string
  validBet: number
  platformWinLoss: number
}

interface GameDataSummaryPanelProps {
  data: {
    today: GameData[]
    yesterday: GameData[]
    thisMonth: GameData[]
  }
}

const GameDataSummaryPanel: React.FC<GameDataSummaryPanelProps> = ({
  data,
}) => {
  const [activeTab, setActiveTab] = useState(TabKey.TODAY)

  const getCurrentData = () => {
    switch (activeTab) {
      case TabKey.TODAY:
        return data.today
      case TabKey.YESTERDAY:
        return data.yesterday
      case TabKey.THIS_MONTH:
        return data.thisMonth
      default:
        return []
    }
  }

  const getNumberColor = (num: number) => {
    return num >= 0 ? '#ff4d4f' : '#52c41a'
  }

  const columns = [
    {
      title: '游戏名称',
      dataIndex: 'name',
      key: 'name',
      width: 120,
      fixed: 'left' as const,
    },
    ...getCurrentData().map((game, index) => ({
      title: game.name,
      dataIndex: `game_${index}`,
      key: `game_${index}`,
      width: 120,
    })),
  ]

  const tableData = [
    {
      key: 'validBet',
      name: '有效投注',
      ...getCurrentData().reduce((acc, game, index) => {
        acc[`game_${index}`] = amountFilter(game.validBet)
        return acc
      }, {} as any),
    },
    {
      key: 'platformWinLoss',
      name: '平台输赢',
      ...getCurrentData().reduce((acc, game, index) => {
        acc[`game_${index}`] = (
          <span style={{ color: getNumberColor(game.platformWinLoss) }}>
            {amountFilter(game.platformWinLoss, { symbol: true })}
          </span>
        )
        return acc
      }, {} as any),
    },
  ]

  return (
    <Card className={styles.gameDataSummaryPanel}>
      <div className={styles.panelHeader}>
        <PanelTitle title="游戏数据汇总" />
        <Tabs
          activeTab={activeTab}
          onChange={(key: string) => setActiveTab(key as TabKey)}
          className={styles.tabSelector}
        >
          <TabPane key="today" title="今天" />
          <TabPane key="yesterday" title="昨天" />
          <TabPane key="thisMonth" title="本月" />
        </Tabs>
      </div>

      <div className={styles.tableContainer}>
        <Table
          columns={columns}
          borderCell
          border
          data={tableData}
          pagination={false}
          size="small"
          className={styles.gameDataTable}
          scroll={{ x: 'max-content' }}
        />
      </div>
    </Card>
  )
}

export default GameDataSummaryPanel
