import React from 'react'
import styles from '../../styles/detail-modal.module.less'
import { amountFilter } from '@/utils/common'

type Item = {
  label: string
  value: number | string
  link?: string
  isWinLoss?: boolean
}

type Props = {
  items: Item[]
  onLinkClick: (key: string) => void
}
const OverviewGrid: React.FC<Props> = ({ items, onLinkClick }) => {
  return (
    <div className={styles.overviewGrid}>
      {items.map((it, idx) => {
        let numValue = Number(it.value)

        if (it.isWinLoss && numValue !== 0) {
          numValue *= -1
        }
        let valueStyle: any
        if (it.isWinLoss) {
          if (numValue > 0) {
            valueStyle = { color: 'red' }
          } else if (numValue < 0) {
            valueStyle = { color: 'rgb(82, 196, 26)' }
          }
        }

        return (
          <div key={idx} className={styles.itemRow}>
            <span className={styles.itemLabel}>{it.label}</span>
            <span className={styles.itemValue} style={valueStyle}>
              {Number.isFinite(numValue)
                ? it?.link === 'orderCount'
                  ? numValue
                  : it.isWinLoss
                  ? amountFilter(numValue, { symbol: true })
                  : amountFilter(numValue).toLocaleString()
                : it.value}
            </span>
            {it.link && (
              <a className={styles.more} onClick={() => onLinkClick(it.link!)}>
                &gt;
              </a>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default OverviewGrid
