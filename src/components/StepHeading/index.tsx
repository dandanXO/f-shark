import React from 'react'
import useLocale from '@/utils/useLocale'
import styles from './style.module.less'
import locale from '@/pages/agent/recharge-withdraw/locale'

function StepHeading({ index = 1, text }: { index: number; text: string }) {
  const t = useLocale(locale)

  return (
    <div className={styles['step-heading']}>
      <span>
        {t['wallet.step']} {index} {'>'}{' '}
      </span>
      <span>{text}</span>
    </div>
  )
}

export default StepHeading
