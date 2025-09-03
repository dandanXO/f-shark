import React from 'react'
import { ColumnProps } from '@arco-design/web-react/es/Table'
import { Button } from '@arco-design/web-react'
import dayjs from '@/utils/timeZone'

enum GameType {
  sport = 1,
  live = 2,
  boardGame = 3,
  slots = 4,
  lottery = 5,
  eSport = 6,
  fish = 7,
  cockFight = 8,
}

const gameTypeOptions = (t: { [key: string]: string }) => [
  {
    value: GameType.sport,
    label: t['betSingleList.gameType.sport'],
  },
  {
    value: GameType.live,
    label: t['betSingleList.gameType.live'],
  },
  {
    value: GameType.boardGame,
    label: t['betSingleList.gameType.boardGame'],
  },
  {
    value: GameType.slots,
    label: t['betSingleList.gameType.slots'],
  },
  {
    value: GameType.lottery,
    label: t['betSingleList.gameType.lottery'],
  },
  {
    value: GameType.eSport,
    label: t['betSingleList.gameType.eSport'],
  },
  {
    value: GameType.fish,
    label: t['betSingleList.gameType.fish'],
  },
  {
    value: GameType.cockFight,
    label: t['betSingleList.gameType.cockFight'],
  },
]

export const historyDetailHeader = (t: { [key: string]: string }) => [
  {
    title: t['betSingleList.columns.bettingTime'],
    dataIndex: 'transactionTime',
    align: 'center' as const,
    render: (timeStamp) => dayjs(timeStamp).format('YYYY-MM-DD HH:mm:ss'),
  },
  {
    title: t['betSingleList.columns.bettingSlipNumber'],
    dataIndex: 'transactionId',
    align: 'center' as const,
  },
  {
    title: t['betSingleList.columns.gameType'],
    dataIndex: 'gameType',
    align: 'center' as const,
    render: (gameId) => {
      return gameTypeOptions(t)?.find((item) => item.value === gameId)?.label
    },
  },
  {
    title: t['betSingleList.columns.betting'],
    dataIndex: 'betContent',
    align: 'center' as const,
  },
  {
    title: t['betSingleList.columns.betAmount'],
    dataIndex: 'betAmount',
    align: 'center' as const,
  },
  {
    title: t['betSingleList.columns.payoutAmount'],
    dataIndex: 'settleAmount',
    align: 'center' as const,
  },
  {
    title: t['betSingleList.columns.result'],
    dataIndex: 'settlementProfit',
    align: 'center' as const,
  },
]

export const getBetHistoryColumns = (
  t: { [key: string]: string },
  callback: (record: Record<string, any>, type: string) => Promise<void>
): ColumnProps[] => {
  return [
    {
      width: 60,
      title: t['bettingDetail.columns.platform'],
      dataIndex: 'gameName',
      align: 'center',
    },
    {
      width: 60,
      title: t['bettingDetail.columns.eligibleBetAmount'],

      dataIndex: 'validBetAmount',
      align: 'center',
    },
    {
      width: 60,
      title: t['bettingDetail.columns.betNumber'],
      dataIndex: 'betCount',
      align: 'center',
      render: (_value, record) => {
        return (
          <Button
            type="text"
            onClick={() => {
              callback(record, 'detail')
            }}
          >
            {record.betCount}
          </Button>
        )
      },
    },
    {
      width: 60,
      title: t['betSingleList.columns.result'],
      dataIndex: 'profit',
      align: 'center',
      render: (value) => {
        return (
          <span
            style={{
              color: value > 0 ? 'red' : value < 0 ? 'rgb(82, 196, 26)' : '',
            }}
          >
            {value}
          </span>
        )
      },
    },
  ]
}
