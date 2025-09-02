import React, { useState } from 'react'
import { Card, Typography, Tabs, Table, Button } from '@arco-design/web-react'
import styles from './index.module.less'

const { Title } = Typography
const TabPane = Tabs.TabPane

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
  const [activeTab, setActiveTab] = useState('today')

  const getCurrentData = () => {
    switch (activeTab) {
      case 'today':
        return data.today
      case 'yesterday':
        return data.yesterday
      case 'thisMonth':
        return data.thisMonth
      default:
        return []
    }
  }

  const formatNumber = (num: number) => {
    if (num >= 0) {
      return `+${num.toLocaleString()}`
    }
    return num.toLocaleString()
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
      fixed: 'left',
    },
    ...getCurrentData().map((game, index) => ({
      title: game.name,
      dataIndex: `game_${index}`,
      key: `game_${index}`,
      width: 120,
      render: () => null,
    })),
  ]

  const tableData = [
    {
      key: 'validBet',
      name: '有效投注',
      ...getCurrentData().reduce((acc, game, index) => {
        acc[`game_${index}`] = game.validBet.toLocaleString()
        return acc
      }, {} as any),
    },
    {
      key: 'platformWinLoss',
      name: '平台输赢',
      ...getCurrentData().reduce((acc, game, index) => {
        acc[`game_${index}`] = (
          <span style={{ color: getNumberColor(game.platformWinLoss) }}>
            {formatNumber(game.platformWinLoss)}
          </span>
        )
        return acc
      }, {} as any),
    },
  ]

  return (
    <Card className={styles.gameDataSummaryPanel}>
      <div className={styles.panelHeader}>
        <Title level={4}>游戏数据汇总</Title>
        <Tabs
          activeTab={activeTab}
          onChange={setActiveTab}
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
