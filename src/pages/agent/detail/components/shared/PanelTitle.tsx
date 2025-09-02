import React from 'react'
import { Typography } from '@arco-design/web-react'
import styles from './PanelTitle.module.less'
import { IconQuestionCircleFill } from '@arco-design/web-react/icon'

const { Title } = Typography

interface PanelTitleProps {
  title: string
  showInfoIcon?: boolean
  onInfoClick?: () => void
  className?: string
}

const PanelTitle: React.FC<PanelTitleProps> = ({
  title,
  showInfoIcon = false,
  onInfoClick,
  className = '',
}) => {
  return (
    <div className={`${styles.panelTitle} ${className}`}>
      <Title heading={4} className={styles.title}>
        {title}
      </Title>
      {showInfoIcon && (
        <div className={styles.infoIcon} onClick={onInfoClick}>
          <IconQuestionCircleFill style={{ color: '#1890ff' }} />
        </div>
      )}
    </div>
  )
}

export default PanelTitle
