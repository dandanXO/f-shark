import React from 'react'
import useLocale from '@/utils/useLocale'
import styles from './style.module.less'
import { Message } from '@arco-design/web-react'

function BaseCopy({ value }: { value: string | number }) {
  const t = useLocale()

  const onCopy = (value: string | number) => {
    import('@fenix/sdk').then((module) => {
      module.clipboard.copyTextToClipboard(value.toString()).then(() => {
        Message.success(t['global.copySuccessful'])
      })
    })
  }

  return <i onClick={() => onCopy(value)} className={styles.copy}></i>
}

export default BaseCopy
