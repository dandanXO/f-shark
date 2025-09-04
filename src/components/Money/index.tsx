import React, { HTMLAttributes } from 'react'
import styles from './style/index.module.less'
import isUndefined from 'lodash/isUndefined'
import cs from 'classnames'

interface Props extends HTMLAttributes<HTMLElement> {
  value: number
  type?: string
}

export default function ({ value, type, ...rest }: Props) {
  if (isUndefined(value)) {
    return <span {...rest}>-</span>
  }
  return (
    // <span className={styles['money']} {...rest}>
    <span
      className={cs(styles['money'], {
        [styles['negative']]: value < 0,
        [styles['underLine']]: type === 'underLine',
      })}
      {...rest}
    >
      {value ? value.toLocaleString('en-US') : value}
    </span>
  )
}
