import React, { useState, useEffect } from 'react'
import styles from './style.module.less'
import { amountFilter } from '@/utils/common'

function QuickAmounts({
  amounts = [],
  amount,
  coin,
  onChange,
}: {
  amounts: number[] | string[]
  amount: number | string
  coin: string
  onChange: (amount: number | string) => void
}) {
  const [activeIndex, setActiveIndex] = useState(-1)

  const onSelect = (item: number | string, index: number) => {
    setActiveIndex(index)
    onChange(item)
  }

  useEffect(() => {
    const index = amounts.findIndex((v) => v === +amount)
    setActiveIndex(index)
  }, [amount, amounts])

  return (
    <div className={styles.quickAmounts}>
      {amounts.map((item, index) => (
        <button
          key={index}
          onClick={() => onSelect(item, index)}
          type="button"
          className={`${styles.quickAmount} ${
            index === activeIndex ? styles.active : ''
          }`}
        >
          {amountFilter(+item)} {coin}
        </button>
      ))}
    </div>
  )
}

export default QuickAmounts
