import React, { CSSProperties, ReactNode } from 'react'
import { Typography } from '@arco-design/web-react'
import cs from 'classnames'
import styles from './style/index.module.less'

interface PanelProps {
  className?: string
  style?: CSSProperties
  title?: ReactNode
  children?: ReactNode
  heading?: 1 | 2 | 3 | 4 | 5 | 6
}

function Panel(props: PanelProps) {
  const { className, style, title, children, heading } = props
  return (
    <div className={cs(styles.panel, className)} style={style}>
      <Typography.Title heading={heading ? heading : 5}>
        {title}
      </Typography.Title>
      {children}
    </div>
  )
}

export default Panel
