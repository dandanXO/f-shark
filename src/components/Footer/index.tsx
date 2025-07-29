import React, { useEffect, useState } from 'react'
import { Layout } from '@arco-design/web-react'
import { FooterProps } from '@arco-design/web-react/es/Layout/interface'
import cs from 'classnames'
import styles from './style/index.module.less'
import useLocale from '@/utils/useLocale'

const { VITE_PLATFORM } = import.meta.env
function Footer(props: FooterProps = {}) {
  const t = useLocale()
  const { className, ...restProps } = props
  // 从meta里面获取commit_sha和commit_date
  const [version, setVersion] = useState('')
  useEffect(() => {
    const commit_sha = document
      .querySelector('meta[name="commit_sha"]')
      ?.getAttribute('content')
    const commit_date = document
      .querySelector('meta[name="commit_date"]')
      ?.getAttribute('content')
    if (commit_date && commit_sha) {
      setVersion(`v${commit_date}.${commit_sha}`)
    }
  }, [])
  return (
    <Layout.Footer className={cs(styles.footer, className)} {...restProps}>
      {VITE_PLATFORM}
      {t['components.agentManagementBackground']}
      <span style={{ color: '#999', marginLeft: 5 }}>{version}</span>
    </Layout.Footer>
  )
}

export default Footer
