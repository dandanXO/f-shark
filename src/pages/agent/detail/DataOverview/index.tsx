import React, { useState } from 'react'
import Col from '@arco-design/web-react/es/Grid/col'
import Row from '@arco-design/web-react/es/Grid/row'
import { Card, Typography, Select } from '@arco-design/web-react'
import Title from '@arco-design/web-react/es/Typography/title'
import dayjs from '@/utils/timeZone'
import locale from '../locale'
import useLocale from '@/utils/useLocale'

import styles from './style.module.less'

const { Text } = Typography

const DetailColumns = [
  'dataOverview.columns.newMembers',
  'dataOverview.columns.activeMembers',
  'menu.detail.rechargeAmount',
  'menu.detail.numberOfBet',
  'sponsoredLinksTable.columns.firstDepositAmount',
  'sponsoredLinksTable.columns.firstRechargeMemberCount',
  'menu.detail.withdrawalAmount',
  'menu.detail.validBet',
  'menu.detail.companySTotalProfitability',
]

const Option = Select.Option

function DashboardRow({ data, title }) {
  console.log(data)

  return (
    <Row className="grid-demo" style={{ marginBottom: 16 }}>
      <Col span={1} className={styles['column']}>
        <div>{title}</div>
      </Col>
      <Col span={2} className={styles['column']}>
        <div>{data.newMembers || 0}</div>
      </Col>
      <Col span={2} className={styles['column']}>
        <div>{data.activeMembers || 0}</div>
      </Col>
      <Col span={2} className={styles['column']}>
        <div>{data.rechargeAmount || 0}</div>
      </Col>
      <Col span={2} className={styles['column']}>
        <div>{data.betMemberCount || 0} </div>
      </Col>
      <Col span={2} className={styles['column']}>
        <div>{data.firstRechargeMemberAmount || 0}</div>
      </Col>
      <Col span={2} className={styles['column']}>
        <div>{data.firstRechargeMemberCount || 0}</div>
      </Col>
      <Col span={2} className={styles['column']}>
        <div>{data.withdrawAmount || 0}</div>
      </Col>
      <Col span={2} className={styles['column']}>
        <div>{data.validBetAmount || 0}</div>
      </Col>
      <Col span={2} className={styles['column']}>
        <div
          style={{
            color:
              data.companyProfit > 0
                ? 'red'
                : data.companyProfit < 0
                ? 'green'
                : '',
          }}
        >
          {data.companyProfit || 0}
        </div>
      </Col>
    </Row>
  )
}

export default function DataOverview({ dashBoredData }) {
  const t = useLocale(locale)
  const options = [t['dateFilter.dailyCount'], t['dateFilter.monthlyCount']]
  const [selectedOption, setSelectedOption] = useState(
    t['dateFilter.dailyCount']
  )

  const handleSelectChange = (value) => {
    setSelectedOption(value)
  }
  return (
    <Card
      hoverable
      style={{ marginBottom: 20, minWidth: '1000px', overflow: 'auto' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <Title heading={5}>{t['menu.detail.dataOverview']} </Title>
        <div>
          <Select
            placeholder="Please select"
            style={{ width: 175 }}
            value={selectedOption}
            onChange={handleSelectChange}
          >
            {options.map((option, index) => (
              <Option key={option} disabled={index === 3} value={option}>
                {option}
              </Option>
            ))}
          </Select>
        </div>
      </div>
      <Row gutter={8} className="grid-demo" style={{ marginBottom: 16 }}>
        <Col span={1} className={styles['column']}></Col>
        {DetailColumns.map((key, index) => (
          <Col
            key={index}
            span={2}
            className={styles['column']}
            style={{ fontWeight: 'bold' }}
          >
            {t[key]}
          </Col>
        ))}
      </Row>
      {selectedOption === t['dateFilter.dailyCount'] && (
        <>
          <DashboardRow
            data={dashBoredData.dataOverviewToday}
            title={t['menu.detail.today']}
          />
          <DashboardRow
            data={dashBoredData.dataOverviewYesterday}
            title={t['menu.detail.yesterday']}
          />
        </>
      )}
      {selectedOption === t['dateFilter.monthlyCount'] && (
        <>
          <DashboardRow
            data={dashBoredData.dataOverviewThisMonday}
            title={t['menu.detail.thisMonth']}
          />
          <DashboardRow
            data={dashBoredData.dataOverviewLastMonday}
            title={t['menu.detail.lastMonth']}
          />
        </>
      )}

      <Row className={'grid-demo'} justify="end">
        {t['menu.detail.dataUpdateTime']}:
        {dayjs(dashBoredData?.dataOverviewThisMonday?.updateTime).format(
          'YYYY-MM-DD HH:mm:ss'
        )}
      </Row>
    </Card>
  )
}
