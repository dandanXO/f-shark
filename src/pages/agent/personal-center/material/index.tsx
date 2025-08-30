// components
import { Card, Typography, Grid } from '@arco-design/web-react'
// utils
import dayjs from '@/utils/timeZoneConversion'
// styles
import styles from './styles/index.module.less'
import { useSelector } from 'react-redux'
import { GlobalState } from '@/store'

const { Row, Col } = Grid
// title
const { Title } = Typography
// 在 material.tsx 中
const Material: React.FC = () => {
  // 获取用户信息
  const userInfo = useSelector((state: GlobalState) => state.userInfo)

  // 解析需要数据
  const { userName, createTime } = userInfo

  // 渲染单个Card组件
  const renderCard = (title: string, message: string) => {
    return (
      <div className={styles.card}>
        <div className={styles.title}>{title}:</div>
        <div className={styles.message}>{message}</div>
      </div>
    )
  }
  // 组件内容
  return (
    <Card className={styles['card']}>
      <Title heading={5}>{'个人资料'}</Title>
      <div className={styles.container}>
        {/* 内容 */}
        <div className={styles.content}>
          <Row gutter={20} style={{ marginBottom: 20 }}>
            <Col span={12}>{renderCard('账户名', userName)}</Col>
            <Col span={12}>
              {renderCard(
                '注册时间',
                dayjs(createTime).format('YYYY-MM-DD HH:mm:ss')
              )}
            </Col>
          </Row>
        </div>
      </div>
    </Card>
  )
}

export default Material
