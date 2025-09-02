import React, { useEffect } from 'react'
import { Button, Typography } from '@arco-design/web-react'
import dayjs from 'dayjs'
import styles from '../../styles/detail-modal.module.less'
import { getWithdrawInfo } from '../api'

const { Text } = Typography

type Props = {
  overview: any
  member: any
  onOpenProxy: () => void
}
const HeaderCard: React.FC<Props> = ({ overview, member, onOpenProxy }) => {
  console.log('member', member)
  const load = async () => {
    const res = await getWithdrawInfo({ agentWallet: true })
  }

  useEffect(() => {
    load()
  }, [member.userId])
  return (
    <div className={styles.headerCard}>
      <div className={styles.headerMeta}>
        <div>
          會員帳號：<b>{overview?.userName}</b>
        </div>
        <div>
          註冊時間：
          {overview?.createTime
            ? dayjs(overview.createTime).format('YYYY-MM-DD HH:mm:ss')
            : '—'}
        </div>
        <div>
          最近登入：
          {overview?.loginTime
            ? dayjs(overview.loginTime).format('YYYY-MM-DD HH:mm:ss')
            : '—'}
        </div>
        <div>
          {member?.vipLevel > 0 ? (
            <Text style={{ color: '#0a0', marginRight: 12 }}>✓ 有效會員</Text>
          ) : (
            'X 無效會員'
          )}
          <Text style={{ color: '#0a0', marginRight: 12 }}>✓ 綁定銀行卡</Text>
          {member?.telephone > 0 ? (
            <Text style={{ color: '#0a0' }}>✓ 已綁定手機號</Text>
          ) : (
            'X 無綁定手機號'
          )}
        </div>
      </div>
      <div>
        <Button size="large" shape="round" type="primary" onClick={onOpenProxy}>
          代充
        </Button>
      </div>
    </div>
  )
}

export default HeaderCard
