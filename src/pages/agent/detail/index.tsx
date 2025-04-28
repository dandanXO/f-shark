import Row from '@arco-design/web-react/es/Grid/row'
import React, { useEffect, useMemo, useState } from 'react'
import styles from './styles/index.module.less'
import { getMemberManagement } from './api'
import { Card, Layout } from '@arco-design/web-react'
import Title from '@arco-design/web-react/es/Typography/title'
import DataOverview from './DataOverview'
import AgentChage from './AgentChange'
import locale from './locale'
import useLocale from '@/utils/useLocale'
import LinkMessage from '@/pages/agent/detail/LinkManage'
import { getAgentMessageList, getHasRead } from '@/components/MessageBox/api'
import { useRequest } from 'ahooks'
import MessageModal from '@/components/MessageBox/modal'

const Sider = Layout.Sider
const Content = Layout.Content

export default function Page() {
  const DashboardCard = ({
    title,
    firstTitle,
    secondTitle,
    firstData,
    secondData,
  }) => {
    return (
      <div className={styles['dashboard-card']}>
        {title && <div className={styles['card-title']}>{title}</div>}

        <div className={styles['card-subtitle']}>
          <span style={{ marginRight: '25px' }}>{firstTitle}</span>
          <span style={{ fontWeight: 'bold' }}>{firstData}</span>
        </div>
        <div className={styles['card-content']}>
          <span style={{ marginRight: '25px' }}>{secondTitle}</span>
          <span>{secondData}</span>
        </div>
      </div>
    )
  }
  const t = useLocale(locale)
  const [dashBoredData, setDashBoredData] = React.useState<any>({})
  useEffect(() => {
    fetchDashBoredData()
  }, [])

  const fetchDashBoredData = async () => {
    try {
      const response = await getMemberManagement({}) // Replace with your API endpoint
      // const data = await response.json();
      setDashBoredData(response.data)
    } catch (error) {
      console.error('Error fetching select options:', error)
    }
  }

  const [data, setData] = useState([])
  const { runAsync } = useRequest(
    async () => {
      const { data } = await getAgentMessageList({
        messageType: 1,
        size: 500,
      })
      const filteredRecords = data?.records?.filter(
        (item) => item.isPopup === true && item.status === 1
      )
      setData(filteredRecords)
      return filteredRecords
    },
    {
      manual: true,
    }
  )

  const [messageModalData, setMessageModalData] = useState({
    visiable: false,
  } as {
    visiable: boolean
    title: string
    message: string
    createTime: string
    id: number
  })

  useMemo(() => {
    if (data) {
      if (data.length) {
        setMessageModalData({
          visiable: true,
          title: data[0].title,
          message: data[0].message,
          createTime: data[0].createTime,
          id: data[0].id,
        })
      }
    }
  }, [data])

  const handleModalSubmit = async () => {
    const newData = data.slice(1)
    setData(newData)
    setMessageModalData({
      ...messageModalData,
      visiable: false,
    })
    await getHasRead({ id: messageModalData.id, messageType: 1 })
  }

  const handleModalCancel = async () => {
    const newData = data.slice(1)
    setData(newData)
    setMessageModalData({
      ...messageModalData,
      visiable: false,
    })
    await getHasRead({ id: messageModalData.id, messageType: 1 })
  }

  useEffect(() => {
    if (!localStorage.getItem('afterLogin')) {
      localStorage.setItem('afterLogin', 'true')
      runAsync()
    }
  }, [runAsync])

  return (
    dashBoredData?.commissionOverviewLastMonth && (
      <Layout>
        <Content
          style={{
            width: '40%',
            overflow: 'scroll',
            marginRight: '20px',
            // minWidth: '1100px',
          }}
        >
          <Card
            hoverable
            style={{ marginBottom: 20, minWidth: '800px', overflow: 'auto' }}
          >
            <Row align="center">
              <Title heading={5}>{t['menu.detail.commissionOverview']}</Title>
              <Title
                type="secondary"
                style={{ marginLeft: '20px' }}
                color="red"
                heading={6}
              >
                {t['AgentDetail.comissionRate']}:{' '}
                {dashBoredData.commissionOverviewThisMonth.commissionRate || 0}%
              </Title>
            </Row>
            <div className="grid-demo">
              <Row className="grid-box" style={{ marginBottom: 16 }}>
                <DashboardCard
                  title={t['menu.detail.totalProfitability']}
                  firstTitle={t['menu.detail.thisMonth']}
                  secondTitle={t['menu.detail.lastMonth']}
                  firstData={
                    dashBoredData.commissionOverviewThisMonth.totalProfit ?? 0
                  }
                  secondData={
                    dashBoredData.commissionOverviewLastMonth.totalProfit
                  }
                />

                {/* TODO 缺少有效投注額 */}

                <DashboardCard
                  title={t['menu.detail.dividend']}
                  firstTitle={t['menu.detail.thisMonth']}
                  secondTitle={t['menu.detail.lastMonth']}
                  firstData={
                    dashBoredData.commissionOverviewThisMonth.dividend ?? 0
                  }
                  secondData={
                    dashBoredData.commissionOverviewLastMonth.dividend
                  }
                />
                <DashboardCard
                  title={t['menu.detail.returnToTheWater']}
                  firstTitle={t['menu.detail.thisMonth']}
                  secondTitle={t['menu.detail.lastMonth']}
                  firstData={
                    dashBoredData.commissionOverviewThisMonth.rebate ?? 0
                  }
                  secondData={dashBoredData.commissionOverviewLastMonth.rebate}
                />

                <DashboardCard
                  title={t['AgentDetail.validMemberCount']}
                  firstTitle={t['menu.detail.thisMonth']}
                  secondTitle={t['menu.detail.lastMonth']}
                  firstData={
                    dashBoredData.commissionOverviewThisMonth
                      .validMemberCount ?? 0
                  }
                  secondData={
                    dashBoredData.commissionOverviewLastMonth.validMemberCount
                  }
                />
              </Row>
            </div>
          </Card>
          <DataOverview dashBoredData={dashBoredData} />
          <AgentChage />
        </Content>
        <Sider style={{ width: '670px' }}>
          <LinkMessage />
        </Sider>

        <MessageModal
          visiable={messageModalData?.visiable}
          {...messageModalData}
          onSubmitModal={handleModalSubmit}
          onCancelModal={handleModalCancel}
        />
      </Layout>
    )
  )
}

//  <Card hoverable style={{ marginBottom: 20 }}>
//         <div style={{ display: 'flex', justifyContent: 'space-between' }}>
//           <Space>
//             <Title>{t['menu.detail.gameData']}</Title>
//             <Button
//               disabled={!dashBoredData?.gameDatasToday}
//               type={activeIndex === 0 ? 'primary' : 'secondary'}
//               onClick={() => setActiveIndex(0)}
//             >
//               {t['menu.detail.today']}
//             </Button>
//             <Button
//               disabled={!dashBoredData?.gameDatasYesterday}
//               type={activeIndex === 1 ? 'primary' : 'secondary'}
//               onClick={() => setActiveIndex(1)}
//             >
//               {t['menu.detail.yesterday']}
//             </Button>
//             <Button
//               type={activeIndex === 2 ? 'primary' : 'secondary'}
//               onClick={() => setActiveIndex(2)}
//             >
//               {t['menu.detail.thisMonth']}
//             </Button>
//             {/* <span>{updateTime}</span> */}
//           </Space>
//           <span>
//             {t['menu.detail.dataUpdateTime']}:
//             {dayjs(dashBoredData.dataOverviewThisMonday.updateTime).format(
//               'YYYY-MM-DD HH:mm:ss'
//             )}
//           </span>
//         </div>

//         <div className={styles['table-container']}>
//           {activeIndex === 0 ? (
//             <table>
//               <thead>
//                 <tr>
//                   <th className={styles['fixed-column']}>
//                     {t['menu.detail.gameName']}
//                   </th>
//                   {dashBoredData.gameDatasToday?.map((item, index) => (
//                     <th key={index}>{item.name}</th>
//                   ))}
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr>
//                   <td className={styles['fixed-column']}>
//                     {t['menu.detail.effectiveBet']}
//                   </td>
//                   {dashBoredData.gameDatasToday?.map((cell, cellIndex) => (
//                     <td key={cellIndex}>{cell.validBetAmount}</td>
//                   ))}
//                 </tr>
//                 <tr>
//                   <td className={styles['fixed-column']}>
//                     {t['menu.detail.winWin']}
//                   </td>
//                   {dashBoredData.gameDatasToday?.map((cell, cellIndex) => (
//                     <td key={cellIndex}>{cell.profit}</td>
//                   ))}
//                 </tr>
//               </tbody>
//             </table>
//           ) : activeIndex === 1 ? (
//             <table>
//               <thead>
//                 <tr>
//                   <th className={styles['fixed-column']}>
//                     {t['menu.detail.gameName']}
//                   </th>
//                   {dashBoredData.gameDatasYesterday?.map((item, index) => (
//                     <th key={index}>{item.name}</th>
//                   ))}
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr>
//                   <td className={styles['fixed-column']}>
//                     {t['menu.detail.effectiveBet']}{' '}
//                   </td>
//                   {dashBoredData.gameDatasYesterday?.map(
//                     (cell, cellIndex) => (
//                       <td key={cellIndex}>{cell.validBetAmount}</td>
//                     )
//                   )}
//                 </tr>
//                 <tr>
//                   <td className={styles['fixed-column']}>
//                     {t['menu.detail.winWin']}{' '}
//                   </td>
//                   {dashBoredData.gameDatasYesterday?.map(
//                     (cell, cellIndex) => (
//                       <td key={cellIndex}>{cell.profit}</td>
//                     )
//                   )}
//                 </tr>
//               </tbody>
//             </table>
//           ) : (
//             <table>
//               <thead>
//                 <tr>
//                   <th className={styles['fixed-column']}>
//                     {t['menu.detail.gameName']}
//                   </th>
//                   {dashBoredData.gameDatasThisMonth &&
//                     dashBoredData.gameDatasThisMonth?.map((item, index) => (
//                       <th key={index}>{item.name}</th>
//                     ))}
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr>
//                   <td className={styles['fixed-column']}>
//                     {t['menu.detail.effectiveBet']}
//                   </td>
//                   {dashBoredData.gameDatasThisMonth &&
//                     dashBoredData.gameDatasThisMonth.map(
//                       (cell, cellIndex) => (
//                         <td key={cellIndex}>{cell.validBetAmount}</td>
//                       )
//                     )}
//                 </tr>
//                 <tr>
//                   <td className={styles['fixed-column']}>
//                     {t['menu.detail.winWin']}{' '}
//                   </td>
//                   {dashBoredData.gameDatasThisMonth &&
//                     dashBoredData.gameDatasThisMonth.map(
//                       (cell, cellIndex) => (
//                         <td
//                           style={{
//                             color: cell.profit > 0 ? 'red' : 'green',
//                           }}
//                           key={cellIndex}
//                         >
//                           {cell.profit}
//                         </td>
//                       )
//                     )}
//                 </tr>
//               </tbody>
//             </table>
//           )}
//         </div>
//       </Card>
