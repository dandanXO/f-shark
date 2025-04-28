import React, { useState } from 'react'
import MemberDetail from './member-detail'
import MemberList from './member-list'
import styles from './styles/index.module.less'
import { IMemberInfo } from './constants'

function MemberManagement() {
  const [visibleDetail, setVisibleDetail] = useState<boolean>(false)
  const [memberInfo, setMemberInfo] = useState<IMemberInfo>()
  return (
    <div className={styles['container']}>
      <MemberList
        setVisbleDetail={setVisibleDetail}
        setMemberInfo={setMemberInfo}
      ></MemberList>
      {visibleDetail && <MemberDetail memberInfo={memberInfo}></MemberDetail>}
    </div>
  )
}

export default MemberManagement
