import React from 'react'
import { Typography, Tooltip } from '@arco-design/web-react'
import styles from './PanelTitle.module.less'
import { IconQuestionCircleFill } from '@arco-design/web-react/icon'

const { Title } = Typography

interface PanelTitleProps {
  title: string
  showInfoIcon?: boolean
  onInfoClick?: () => void
  className?: string
  tooltipContent?: string
}

const PanelTitle: React.FC<PanelTitleProps> = ({
  title,
  showInfoIcon = false,
  onInfoClick,
  className = '',
  tooltipContent,
}) => {
  const infoIcon = (
    <div className={styles.infoIcon} onClick={onInfoClick}>
      <IconQuestionCircleFill style={{ color: '#1890ff' }} />
    </div>
  )

  return (
    <div className={`${styles.panelTitle} ${className}`}>
      <Title heading={4} className={styles.title}>
        {title}
      </Title>
      {showInfoIcon &&
        (tooltipContent ? (
          <Tooltip
            content={
              <div style={{ whiteSpace: 'pre-line' }}>{tooltipContent}</div>
            }
            position="rt"
            trigger="hover"
          >
            {infoIcon}
          </Tooltip>
        ) : (
          infoIcon
        ))}
    </div>
  )
}

export default PanelTitle
