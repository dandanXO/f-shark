import React from 'react'
import styles from './DataCard.module.less'
import { amountFilter } from '@/utils/common'

interface DataCardProps {
  title: string
  thisMonth: number
  lastMonth: number
  showSign?: boolean
  className?: string
}

const DataCard: React.FC<DataCardProps> = ({
  title,
  thisMonth,
  lastMonth,
  className = '',
}) => {
  const getNumberColor = (num: number, { isLastMonth = false } = {}) => {
    const defaultColor = isLastMonth ? '#999' : '#000'
    if (num === 0) return defaultColor
    return num >= 0 ? '#ff4d4f' : '#52c41a'
  }

  return (
    <div className={`${styles.dataCard} ${className}`}>
      <div className={styles.cardTitle}>{title}</div>
      <div className={styles.cardData}>
        <div className={styles.cardDataItem}>
          <div className={styles.thisMonth}>本月</div>
          <div style={{ color: getNumberColor(thisMonth) }}>
            {amountFilter(thisMonth, { symbol: true })}
          </div>
        </div>
        <div className={styles.cardDataItem}>
          <div className={styles.lastMonth}>上月</div>
          <div
            style={{ color: getNumberColor(lastMonth, { isLastMonth: true }) }}
          >
            {amountFilter(lastMonth, { symbol: true })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default DataCard
