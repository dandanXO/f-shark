import React from 'react'
import { Typography } from '@arco-design/web-react'
import styles from './SectionTitle.module.less'

const { Title } = Typography

interface SectionTitleProps {
  title: string
  level?: 1 | 2 | 3 | 4 | 5
  className?: string
}

const SectionTitle: React.FC<SectionTitleProps> = ({
  title,
  level = 5,
  className = '',
}) => {
  return (
    <Title 
      heading={level} 
      className={`${styles.sectionTitle} ${className}`}
    >
      {title}
    </Title>
  )
}

export default SectionTitle
