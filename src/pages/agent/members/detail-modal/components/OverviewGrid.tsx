import React from 'react'
import styles from '../../styles/detail-modal.module.less'

type Item = {
  label: string
  value: number | string
  link?: string
  valueColor?: (v: number) => string | undefined
}

type Props = {
  items: Item[]
  onLinkClick: (key: string) => void
}

const OverviewGrid: React.FC<Props> = ({ items, onLinkClick }) => {
  return (
    <div className={styles.overviewGrid}>
      {items.map((it, idx) => (
        <div key={idx} className={styles.itemRow}>
          <span className={styles.itemLabel}>{it.label}</span>
          <span
            className={styles.itemValue}
            style={
              it.valueColor
                ? { color: it.valueColor(Number(it.value)) }
                : undefined
            }
          >
            {(it as any).value?.toLocaleString?.() ?? it.value}
          </span>
          {it.link && (
            <a className={styles.more} onClick={() => onLinkClick(it.link!)}>
              &gt;
            </a>
          )}
        </div>
      ))}
    </div>
  )
}

export default OverviewGrid
