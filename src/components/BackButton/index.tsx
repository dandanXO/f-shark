import React from 'react'
import { Button, ButtonProps } from '@arco-design/web-react'
import styles from './style.module.less'
import { IconLeft } from '@arco-design/web-react/icon'

type PropType = {
  icon?: 'back' | 'down'
} & ButtonProps

const BaseButton = ({ icon = 'back', ...restProps }: PropType) => {
  return (
    <Button
      className={styles.backButton}
      {...restProps}
      icon={<IconLeft />}
    ></Button>
  )
}

export default BaseButton
