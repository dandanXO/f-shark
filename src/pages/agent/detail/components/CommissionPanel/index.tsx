import React from 'react'
import { Card, Typography } from '@arco-design/web-react'
import styles from './index.module.less'
import DataCard from './DataCard'
import PanelTitle from '../shared/PanelTitle'
import { amountFilter } from '@/utils/common'

const { Text } = Typography

export interface CommissionData {
  commissionRate: number
  lastMonthDeduction: number
  monthBeforeLastDeduction: number
  totalProfit: {
    thisMonth: number
    lastMonth: number
  }
  netProfit: {
    thisMonth: number
    lastMonth: number
  }
  bonus: {
    thisMonth: number
    lastMonth: number
  }
  estimatedCommission: {
    thisMonth: number
    lastMonth: number
  }
  platformFee: {
    thisMonth: number
    lastMonth: number
  }
  depositWithdrawFee: {
    thisMonth: number
    lastMonth: number
  }
  rebate: {
    thisMonth: number
    lastMonth: number
  }
}

interface CommissionPanelProps {
  data: CommissionData
}

const CommissionPanel: React.FC<CommissionPanelProps> = ({ data }) => {
  return (
    <Card className={styles.commissionPanel} style={{ marginBottom: 20 }}>
      {/* 标题单独一行 */}
      <PanelTitle
        title="本月会员佣金"
        showInfoIcon={true}
        className={styles.panelHeader}
      />

      {/* 数据网格：4列2行 */}
      <div className={styles.dataGrid}>
        {/* 第一行：4个数据块 */}
        <div className={styles.gridRow}>
          {/* 佣金信息块 */}
          <div className={styles.commissionInfoBlock}>
            <div className={styles.infoContent}>
              <div className={styles.infoItem}>
                <Text className={styles.infoLabel}>佣金比例</Text>
                <Text className={styles.infoValue}>{data.commissionRate}%</Text>
              </div>
              <div className={styles.infoItem}>
                <Text className={styles.infoLabel}>上月抵扣</Text>
                <Text className={styles.infoValue}>
                  {amountFilter(data.lastMonthDeduction)}
                </Text>
              </div>
              <div className={styles.infoItem}>
                <Text className={styles.infoLabel}>上上月抵扣</Text>
                <Text className={styles.infoValue}>
                  {amountFilter(data.lastMonthDeduction)}
                </Text>
              </div>
            </div>
          </div>

          {/* 总盈利 */}
          <DataCard
            title="总盈利"
            thisMonth={data.totalProfit.thisMonth}
            lastMonth={data.totalProfit.lastMonth}
            showSign={true}
          />

          {/* 净盈利 */}
          <DataCard
            title="净盈利"
            thisMonth={data.netProfit.thisMonth}
            lastMonth={data.netProfit.lastMonth}
            showSign={true}
          />

          {/* 红利 */}
          <DataCard
            title="红利"
            thisMonth={data.bonus.thisMonth}
            lastMonth={data.bonus.lastMonth}
          />
        </div>

        {/* 第二行：4个数据块 */}
        <div className={styles.gridRow}>
          {/* 预计会员佣金 */}
          <DataCard
            title="预计会员佣金"
            thisMonth={data.estimatedCommission.thisMonth}
            lastMonth={data.estimatedCommission.lastMonth}
          />

          {/* 平台费 */}
          <DataCard
            title="平台费"
            thisMonth={data.platformFee.thisMonth}
            lastMonth={data.platformFee.lastMonth}
            showSign={true}
          />

          {/* 存提手续费 */}
          <DataCard
            title="存提手续费"
            thisMonth={data.depositWithdrawFee.thisMonth}
            lastMonth={data.depositWithdrawFee.lastMonth}
          />

          {/* 返水 */}
          <DataCard
            title="返水"
            thisMonth={data.rebate.thisMonth}
            lastMonth={data.rebate.lastMonth}
          />
        </div>
      </div>
    </Card>
  )
}

export default CommissionPanel
