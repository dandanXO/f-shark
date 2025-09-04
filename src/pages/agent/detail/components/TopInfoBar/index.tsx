import React, { useEffect, useMemo, useState } from 'react'
import { Card, Typography } from '@arco-design/web-react'
import Row from '@arco-design/web-react/es/Grid/row'
import Col from '@arco-design/web-react/es/Grid/col'
import styles from './index.module.less'
import dayjs from 'dayjs'
import {
  rechargeForOwnPermission,
  withdrawPermission,
} from '@/utils/permission'

const { Text } = Typography

interface TopInfoBarProps {
  historicalRechargeMembers?: number
  thisMonthActiveMembers?: number
  onRecharge?: () => void
  onWithdraw?: () => void
}

const TopInfoBar: React.FC<TopInfoBarProps> = ({
  historicalRechargeMembers = 21,
  thisMonthActiveMembers = 12,
  onRecharge,
  onWithdraw,
}) => {
  const [commissionDeadline, setCommissionDeadline] = useState('2024-06-30')
  useEffect(() => {
    // 计算本月最后一天
    const endOfMonth = dayjs().endOf('month')
    const formattedDate = endOfMonth.format('YYYY-MM-DD')
    setCommissionDeadline(formattedDate)
  })

  const remainingDays = useMemo(() => {
    const today = dayjs()
    const deadline = dayjs(commissionDeadline)
    return deadline.diff(today, 'day') + 1
  }, [commissionDeadline])

  return (
    <Row gutter={[16, 16]} style={{ marginBottom: 20 }}>
      {/* 左侧卡片：剩余天数和佣金截止日期 */}
      <Col span={8}>
        <Card className={styles.infoCard}>
          <div className={styles.infoContent}>
            <div className={styles.infoItem}>
              <Text className={styles.remainingDays}>剩余</Text>
              <Text className={styles.remainingDaysNumber}>
                {remainingDays}
              </Text>
              <Text className={styles.remainingDays}>天</Text>
            </div>
            <div className={styles.divider}></div>
            <div className={styles.infoItem}>
              <Text className={styles.commissionDeadline}>
                本期佣金统计截止
              </Text>
              <Text className={styles.commissionDate}>
                {commissionDeadline}
              </Text>
            </div>
          </div>
        </Card>
      </Col>

      {/* 中间卡片：账户充值和余额提现 */}
      <Col span={8}>
        <Card className={styles.actionCard}>
          <div className={styles.actionContent}>
            {rechargeForOwnPermission() && (
              <div className={styles.actionItem} onClick={onRecharge}>
                <div className={styles.actionIcon}>
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <circle cx="16" cy="16" r="16" fill="#52c41a" />
                    <path d="M12 12h8v8h-8z" fill="white" />
                    <path d="M14 14h4v4h-4z" fill="#52c41a" />
                    <circle cx="16" cy="16" r="2" fill="white" />
                  </svg>
                </div>
                <Text className={styles.actionLabel}>账户充值</Text>
              </div>
            )}
            <div className={styles.divider}></div>
            {withdrawPermission() && (
              <div className={styles.actionItem} onClick={onWithdraw}>
                <div className={styles.actionIcon}>
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <circle cx="16" cy="16" r="16" fill="#52c41a" />
                    <path d="M8 12h16v8H8z" fill="white" />
                    <text
                      x="16"
                      y="18"
                      textAnchor="middle"
                      fill="#52c41a"
                      fontSize="12"
                      fontWeight="bold"
                    >
                      ¥
                    </text>
                  </svg>
                </div>
                <Text className={styles.actionLabel}>余额提现</Text>
              </div>
            )}
          </div>
        </Card>
      </Col>

      {/* 右侧卡片：会员统计 */}
      <Col span={8}>
        <Card className={styles.statsCard}>
          <div className={styles.statsContent}>
            <div className={styles.statsItem}>
              <Text className={styles.statsLabel}>本月充值会员</Text>
              <Text className={styles.statsValue}>
                {historicalRechargeMembers}
              </Text>
            </div>
            <div className={styles.divider}></div>
            <div className={styles.statsItem}>
              <Text className={styles.statsLabel}>本月活跃会员</Text>
              <Text className={styles.statsValue}>
                {thisMonthActiveMembers}
              </Text>
            </div>
          </div>
        </Card>
      </Col>
    </Row>
  )
}

export default TopInfoBar
