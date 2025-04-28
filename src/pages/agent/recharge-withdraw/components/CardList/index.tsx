import React, { useCallback, useEffect, useState } from 'react'
import styles from './style.module.less'
import { domainFilter } from '@/utils/domain'
import useLocale from '@/utils/useLocale'
import { Card, Usdt } from '../../api/types'
import cs from 'classnames'

const CardItem = ({
  data,
  active,
  activeTab,
}: {
  data: Card
  active: boolean
  activeTab: string
}) => {
  return (
    <div
      className={`${styles['withdraw-card-item']} ${active && styles.active}`}
    >
      <div
        className={cs([
          styles['flex'],
          styles['justify-between'],
          {
            [styles.cryptoStyle]: activeTab !== 'Fiat',
          },
        ])}
      >
        <img
          src={
            activeTab === 'Fiat'
              ? domainFilter(data.bankLogo)
              : domainFilter(data.logo)
          }
          className={styles.img}
          alt="bankLogo"
          width={36}
          height={36}
        />

        {activeTab === 'Fiat' ? (
          <p className={styles['card-no']}>{data.cardNo}</p>
        ) : (
          <div>
            <div>
              {data.protocol} ({data.nickName})
            </div>
            <p className={styles['card-no']}>{data.address}</p>
          </div>
        )}
      </div>
      <span>{data.bankName}</span>
    </div>
  )
}

const CardList = ({
  list = [],
  selectedIndex,
  activeTab,
  ...restProps
}: {
  list: Card[] | Usdt[]
  selectedIndex: number
  activeTab: string
  onChange: (card: Card) => void
}) => {
  const t = useLocale()

  const [activeIndex, setActiveIndex] = useState(selectedIndex)

  const onChange = useCallback(
    (index: number) => {
      setActiveIndex(index)
      const card = list.find((v, i) => index === i)
      card && restProps.onChange(card)
    },
    [list, restProps]
  )

  useEffect(() => {
    // onChange(selectedIndex)
  }, [selectedIndex, list, onChange])

  return (
    <div className={styles['withdraw-cards']}>
      {list.length ? (
        list.map((item, index) => (
          <div
            className={styles['embla__slide']}
            key={item.cardId}
            onClick={() => onChange(index)}
          >
            <CardItem
              data={item}
              active={index === activeIndex}
              activeTab={activeTab}
            />
          </div>
        ))
      ) : (
        <div
          onClick={() => {
            onChange(null)
          }}
          className={styles['withdraw-cards-empty']}
        >
          <p>
            {activeTab === 'Cryptocurrency'
              ? t['wallet.withdraw.noUsdt']
              : t['wallet.withdraw.noCard']}
          </p>
        </div>
      )}
    </div>
  )
}

export default CardList
