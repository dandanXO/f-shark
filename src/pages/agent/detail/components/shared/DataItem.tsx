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
  className?: string
}

const DataItem: React.FC<DataItemProps> = ({
  label,
  todayValue,
  yesterdayValue,
  todayColor = '#1890ff',
  yesterdayColor = '#333',
  className = '',
}) => {
  return (
    <div className={`${styles.dataItem} ${className}`}>
      <div className={styles.dataLabel}>{label}</div>
      <div className={styles.dataValues}>
        <span className={styles.todayValue} style={{ color: todayColor }}>
          {amountFilter(todayValue, { symbol: true })}
        </span>
        <span
          className={styles.yesterdayValue}
          style={{ color: yesterdayColor }}
        >
          {amountFilter(yesterdayValue, { symbol: true })}
        </span>
      </div>
    </div>
  )
}

export default DataItem
