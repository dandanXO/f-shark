import React from 'react'
import { Switch, Route, Redirect, useRouteMatch } from 'react-router-dom'
import { Layout } from '@arco-design/web-react'

import PageTopBar from './common/PageTopBar'
import MemberListPage from './list/MemberListPage'
import GameWinLossPage from './game-winloss/GameWinLossPage'
import GameOrdersPage from './game-orders/GameOrdersPage'

import styles from './styles/index.module.less'

const FullPageLayout: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <Layout className={styles.container}>
      <Layout.Header className={styles.header}>
        <PageTopBar />
      </Layout.Header>
      <Layout.Content className={styles.content}>{children}</Layout.Content>
    </Layout>
  )
}

const MembersModule: React.FC = () => {
  const { path } = useRouteMatch()

  return (
    <FullPageLayout>
      <Switch>
        <Route exact path={path} component={MemberListPage} />

        <Route
          exact
          path={`${path}/:memberId/games`}
          render={(props) => (
            <GameWinLossPage key={props.match.params.memberId} />
          )}
        />

        <Route
          exact
          path={`${path}/:memberId/games/:gameId/orders`}
          render={(props) => (
            // 依 memberId / gameId / query 變動強制 remount
            <GameOrdersPage
              key={`${props.match.params.memberId}-${
                props.match.params.gameId
              }-${props.location.search || ''}`}
            />
          )}
        />

        <Redirect to={path} />
      </Switch>
    </FullPageLayout>
  )
}

export default MembersModule
