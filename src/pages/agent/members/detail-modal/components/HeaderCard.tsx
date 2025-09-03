import React, { useEffect } from 'react'
import { Button, Typography } from '@arco-design/web-react'
import dayjs from 'dayjs'
import styles from '../../styles/detail-modal.module.less'
import { getWithdrawInfo } from '../api'
import { rechargeForOthersPermission } from '@/utils/permission'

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
          会员账号：<b>{overview?.userName}</b>
        </div>
        <div>
          注册时间：
          {overview?.createTime
            ? dayjs(overview.createTime).format('YYYY-MM-DD HH:mm:ss')
            : '—'}
        </div>
        <div>
          最近登录：
          {overview?.loginTime
            ? dayjs(overview.loginTime).format('YYYY-MM-DD HH:mm:ss')
            : '—'}
        </div>
        <div>
          {member?.vipLevel > 0 ? (
            <Text style={{ color: 'rgb(82, 196, 26)', marginRight: 12 }}>
              ✓ 有效会员
            </Text>
          ) : (
            'X 无效会员'
          )}
          <Text style={{ color: 'rgb(82, 196, 26)', marginRight: 12 }}>
            ✓ 绑定银行卡
          </Text>
          {member?.telephone > 0 ? (
            <Text style={{ color: 'rgb(82, 196, 26)' }}>✓ 已绑定手机号</Text>
          ) : (
            'X 无绑定手机号'
          )}
        </div>
      </div>
      {rechargeForOthersPermission() && (
        <div>
          <Button
            size="large"
            shape="round"
            type="primary"
            onClick={onOpenProxy}
          >
            代充
          </Button>
        </div>
      )}
    </div>
  )
}

export default HeaderCard
