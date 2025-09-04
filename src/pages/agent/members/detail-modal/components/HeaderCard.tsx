import React, { useEffect, useState } from 'react'
import { Button, Typography } from '@arco-design/web-react'
import dayjs from 'dayjs'
import styles from '../../styles/detail-modal.module.less'
import { getPaymentInfo } from '../api'
import { rechargeForOthersPermission } from '@/utils/permission'

const { Text } = Typography

type Props = {
  overview: any
  member: any
  onOpenProxy: () => void
  defaultRange: [number, number]
}
const HeaderCard: React.FC<Props> = ({
  overview,
  member,
  onOpenProxy,
  defaultRange,
}) => {
  const [paymentInfo, setPaymentInfo] = useState()
  const load = async () => {
    const res = await getPaymentInfo({ userId: member?.userId })
    setPaymentInfo(res?.data)
  }

  useEffect(() => {
    load()
  }, [member.userId])
  return (
    <div>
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
              <Text style={{ marginRight: 12 }}>X 无效会员</Text>
            )}
            {paymentInfo?.length > 0 ? (
              <Text style={{ color: 'rgb(82, 196, 26)', marginRight: 12 }}>
                ✓ 绑定银行卡
              </Text>
            ) : (
              <Text style={{ marginRight: 12 }}>X 无绑定银行卡</Text>
            )}
            {overview?.telephone ? (
              <Text style={{ color: 'rgb(82, 196, 26)' }}>✓ 已绑定手机号</Text>
            ) : (
              <Text>X 无绑定手机号</Text>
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
      <div className={styles.dataTime}>
        数据时间段:
        {` ${dayjs(defaultRange[0])?.format('YYYY-MM-DD')} - ${dayjs(
          defaultRange[1]
        )?.format('YYYY-MM-DD')} `}
      </div>
    </div>
  )
}

export default HeaderCard
