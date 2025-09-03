import React from 'react'
import { Typography } from '@arco-design/web-react'
import styles from './DataItem.module.less'
import { amountFilter } from '@/utils/common'

const { Text } = Typography

interface DataItemProps {
  label: string
  todayValue: number | string
  yesterdayValue: number | string
  todayColor?: string
  yesterdayColor?: string
  showAsMoney?: boolean
  showSymbol?: boolean
  className?: string
}

const DataItem: React.FC<DataItemProps> = ({
  label,
  todayValue,
  yesterdayValue,
  todayColor = '#000',
  yesterdayColor = '#999',
  showAsMoney = false,
  showSymbol = false,
  className = '',
}) => {
  return (
    <div className={`${styles.dataItem} ${className}`}>
      <div className={styles.dataLabel}>{label}</div>
      <div className={styles.dataValues}>
        <span className={styles.todayValue} style={{ color: todayColor }}>
          {showAsMoney
            ? amountFilter(todayValue, { symbol: showSymbol })
            : todayValue}
        </span>
        <span
          className={styles.yesterdayValue}
          style={{ color: yesterdayColor }}
        >
          {showAsMoney
            ? amountFilter(yesterdayValue, { symbol: showSymbol })
            : yesterdayValue}
        </span>
      </div>
    </div>
  )
}

export default DataItem
