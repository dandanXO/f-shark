import React from 'react'
import { Typography } from '@arco-design/web-react'
import styles from './MetricDisplay.module.less'

const { Text } = Typography

interface MetricDisplayProps {
  label: string
  value: string | number
  valueColor?: string
  size?: 'small' | 'medium' | 'large'
  className?: string
}

const MetricDisplay: React.FC<MetricDisplayProps> = ({
  label,
  value,
  valueColor = '#333',
  size = 'medium',
  className = '',
}) => {
  return (
    <div className={`${styles.metricDisplay} ${styles[size]} ${className}`}>
      <Text className={styles.label}>{label}</Text>
      <Text className={styles.value} style={{ color: valueColor }}>
        {value}
      </Text>
    </div>
  )
}

export default MetricDisplay
