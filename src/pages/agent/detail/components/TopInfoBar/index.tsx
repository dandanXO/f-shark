import React from 'react'
import { Card, Typography } from '@arco-design/web-react'
import Row from '@arco-design/web-react/es/Grid/row'
import Col from '@arco-design/web-react/es/Grid/col'
import styles from './index.module.less'

const { Text } = Typography

interface TopInfoBarProps {
  remainingDays?: number
  commissionDeadline?: string
}

const TopInfoBar: React.FC<TopInfoBarProps> = ({
  remainingDays = 19,
  commissionDeadline = '2025-08-31',
}) => {
  return (
    <Card className={styles.topInfoBar} style={{ marginBottom: 16 }}>
      <Row justify="space-between" align="center">
        <Col>
          <Text className={styles.remainingDays}>剩余{remainingDays}天</Text>
        </Col>
        <Col>
          <Text className={styles.commissionDeadline}>
            本期佣金统计截止{commissionDeadline}
          </Text>
        </Col>
      </Row>
    </Card>
  )
}

export default TopInfoBar
