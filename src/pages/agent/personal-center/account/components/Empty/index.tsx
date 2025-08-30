import React, { ReactNode } from 'react'
import styles from './style.module.less'

const Empty = ({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) => {
  return (
    <div className={`${styles.empty} ${className} absolute h-full w-full`}>
      <img
        src="/assets/wallet/empty.svg"
        alt="empty"
        width={100}
        height={100}
      />
      <div className={styles.emptyDesc}>{children}</div>
    </div>
  )
}

export default Empty
