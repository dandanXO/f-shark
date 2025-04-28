import React from 'react'
import useLocale from '@/utils/useLocale'
import { Card, Tabs, Divider, DatePicker } from '@arco-design/web-react'
import locale from './locale'
import styles from './styles/index.module.less'
import dayjs from '@/utils/timeZone'
import { Tags } from './constants'
import TopUpRecord from './top-up-record'
import WithdrawRecord from './withdraw-record'
import BettingDetail from './betting-detail'
import DepositRecord from './deposit-record'
import Trailfee from './trailFee'
import { getmemberDetail } from '../api'
import { IMemberInfo } from '../constants'
import { useEffect, useState } from 'react'
import { useRequest } from 'ahooks'

const TabPane = Tabs.TabPane

function MemberDetail({ memberInfo }: { memberInfo: IMemberInfo }) {
  const t = useLocale(locale)
  const [statisticsTime, setStatisticsTime] = useState([
    dayjs(memberInfo.createTime),
    dayjs(),
  ])
  const { run, data: memberDetailInfo } = useRequest(async () => {
    const res = await getmemberDetail({
      memberUserId: memberInfo.userId,
      statisticBegin: Number(statisticsTime[0].format('YYYYMMDD')),
      statisticEnd: Number(statisticsTime[1].format('YYYYMMDD')),
    })
    return res.data
  })

  useEffect(() => {
    setStatisticsTime([dayjs(memberInfo.createTime), dayjs()])
  }, [memberInfo])

  useEffect(() => {
    run()
  }, [statisticsTime])

  return (
    memberDetailInfo && (
      <Card className={styles['right-content']}>
        <div className={styles['detail-box']}>
          <div className={styles['detail-top']}>
            <table>
              <tr>
                <th>
                  <span>{t['memberDetail.memberInfo.memberId']}：</span>
                  <span>{memberDetailInfo?.userName}</span>
                  <span className={styles['detail-valid-status']}>
                    {memberDetailInfo?.vipLevel
                      ? t['memberDetail.memberInfo.valid']
                      : t['memberDetail.memberInfo.normal']}
                  </span>
                </th>
                <th>
                  <span>{t['memberDetail.memberInfo.vipLevel']}：</span>
                  {memberDetailInfo?.vipLevel}
                </th>
                <th>
                  {t['memberDetail.memberInfo.balance']}：
                  <span>{memberDetailInfo?.balance}</span>
                </th>
              </tr>
              <tr>
                <th>
                  {t['memberDetail.memberInfo.registrationTime']}：
                  {dayjs(memberDetailInfo?.createTime).format(
                    'YYYY-MM-DD HH:mm:ss'
                  )}
                </th>
                <th>
                  {t['memberDetail.memberInfo.registrationLink']}：
                  <span
                    style={{
                      wordWrap: 'break-word',
                      overflowWrap: 'break-word',
                    }}
                  >
                    {memberDetailInfo?.fromLink}
                  </span>
                </th>
                <th>
                  {t['memberDetail.memberInfo.register']}：
                  {`${memberDetailInfo?.device}`}
                  {memberDetailInfo?.deviceId
                    ? `(${memberDetailInfo?.deviceId})`
                    : ''}
                </th>
              </tr>
              <tr>
                <th>
                  {t['memberDetail.memberInfo.firstDepositAmount']}：
                  <span>
                    {memberDetailInfo?.firstRechargeAmount
                      ? memberDetailInfo?.firstRechargeAmount
                      : '-'}
                  </span>
                </th>
                <th>
                  {t['memberDetail.memberInfo.firstDepositTime']}：
                  <span>
                    {memberDetailInfo?.firstRechargeTime
                      ? dayjs(memberDetailInfo?.firstRechargeTime).format(
                          'YYYY-MM-DD HH:mm:ss'
                        )
                      : '-'}
                  </span>
                </th>
                <th>
                  {t['memberList.columns.lastLoginTime']}：
                  <span>
                    {memberDetailInfo?.loginTime
                      ? dayjs(memberDetailInfo?.loginTime).format(
                          'YYYY-MM-DD HH:mm:ss'
                        )
                      : '-'}
                  </span>
                </th>
              </tr>
            </table>
          </div>

          <div style={{ marginTop: 70, marginBottom: 20, color: '#1e1e1e' }}>
            {t['memberDetail.memberInfo.statisticsTime']}{' '}
            <DatePicker.RangePicker
              value={[statisticsTime[0], statisticsTime[1]]}
              onChange={(value, date) => {
                value
                  ? setStatisticsTime(date)
                  : setStatisticsTime([dayjs(memberInfo.createTime), dayjs()])
              }}
              showTime
              format="YYYY-MM-DD"
              triggerProps={{
                className: styles['time-picker'],
              }}
              onOk={(value, date) => {
                setStatisticsTime(date)
              }}
              timezone="Etc/GMT-7"
            />
          </div>
          <Card>
            <div className={styles['table-container']}>
              <table>
                <tr style={{ backgroundColor: '#DDDDDD' }}>
                  <th>{t['memberDetail.memberInfo.depositAmount']} </th>
                  <th> {t['memberDetail.memberInfo.withdrawalAmount']}</th>
                  <th> {t['memberDetail.memberInfo.reloadAmount']}</th>
                  <th> {t['recharge.placeholder.experienceGoldAmount']}</th>
                  <th>{t['memberDetail.memberInfo.betAmount']}</th>
                </tr>
                <tr>
                  <td>{memberDetailInfo?.rechargeAmount}</td>
                  <td>{memberDetailInfo?.withdrawAmount}</td>
                  <td>{memberDetailInfo?.insteadRechargeAmount}</td>
                  <td>{memberDetailInfo?.trailFee ?? 0}</td>
                  <td>{memberDetailInfo?.betAmount}</td>
                </tr>
                <tr style={{ backgroundColor: '#DDDDDD' }}>
                  <th>{t['memberDetail.memberInfo.effectiveBetAmount']}</th>
                  <th>{t['memberDetail.memberInfo.dividend']}</th>
                  <th>{t['memberDetail.memberInfo.rebate']}</th>
                  <th>{t['memberDetail.memberInfo.companyWinLoss']}</th>
                </tr>
                <tr>
                  <td>{memberDetailInfo?.validBetAmount}</td>
                  <td>{memberDetailInfo?.dividend}</td>
                  <td>{memberDetailInfo?.rebate}</td>
                  <td>
                    <span
                      style={{
                        color:
                          memberDetailInfo?.companyProfitAmount > 0
                            ? 'red'
                            : memberDetailInfo?.companyProfitAmount < 0
                            ? 'green'
                            : '',
                      }}
                    >
                      {memberDetailInfo?.companyProfitAmount}
                    </span>
                  </td>
                </tr>
              </table>
            </div>
          </Card>
          <Divider />
          <Tabs defaultActiveTab="depositRecord" type={'rounded'}>
            {Tags(t)?.map((tab) => {
              return (
                <TabPane
                  key={tab.key}
                  title={tab.title}
                  className={styles['tab-content']}
                  destroyOnHide={true}
                >
                  {tab.key === 'depositRecord' ? (
                    <DepositRecord
                      memberUserId={memberInfo?.userId}
                      statisticBegin={Number(
                        statisticsTime[0].format('YYYYMMDD')
                      )}
                      statisticEnd={Number(
                        statisticsTime[1].format('YYYYMMDD')
                      )}
                    />
                  ) : tab.key === 'topUpRecord' ? (
                    <TopUpRecord
                      memberUserId={memberInfo?.userId}
                      statisticBegin={Number(
                        statisticsTime[0].format('YYYYMMDD')
                      )}
                      statisticEnd={Number(
                        statisticsTime[1].format('YYYYMMDD')
                      )}
                    />
                  ) : tab.key === 'withdrawalRecord' ? (
                    <WithdrawRecord
                      memberUserId={memberInfo?.userId}
                      statisticBegin={Number(
                        statisticsTime[0].format('YYYYMMDD')
                      )}
                      statisticEnd={Number(
                        statisticsTime[1].format('YYYYMMDD')
                      )}
                    />
                  ) : tab.key === 'trailFee' ? (
                    <Trailfee
                      memberUserId={memberInfo?.userId}
                      statisticBegin={Number(
                        statisticsTime[0].format('YYYYMMDD')
                      )}
                      statisticEnd={Number(
                        statisticsTime[1].format('YYYYMMDD')
                      )}
                    />
                  ) : (
                    <BettingDetail
                      memberUserId={memberInfo?.userId}
                      statisticBegin={Number(
                        statisticsTime[0].format('YYYYMMDD')
                      )}
                      statisticEnd={Number(
                        statisticsTime[1].format('YYYYMMDD')
                      )}
                    />
                  )}
                </TabPane>
              )
            })}
          </Tabs>
        </div>
      </Card>
    )
  )
}
export default MemberDetail
