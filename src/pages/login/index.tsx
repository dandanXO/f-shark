import React, { useEffect } from 'react'
import Footer from '@/components/Footer'
import logo from '@/assets/ab_logo_long.png'
import LoginForm from './form'
import LoginBanner from './banner'
import styles from './style/index.module.less'
import useLocale from '@/utils/useLocale'

const { VITE_PLATFORM } = import.meta.env
function Login() {
  const t = useLocale()
  useEffect(() => {
    document.body.setAttribute('arco-theme', 'light')
  }, [])

  return (
    <div className={styles.container}>
      <div className={styles.logo}>
        <img src={logo} alt="Logo" style={{ width: '120px', height: '28px' }} />
        {/* <div className={styles['logo-text']}>
          {VITE_PLATFORM}
          {t['components.agentManagementBackground']}
        </div> */}
      </div>
      <div className={styles.content}>
        <div className={styles['content-inner']}>
          <LoginForm />
        </div>
        <div className={styles.footer}>
          <Footer />
        </div>
      </div>
    </div>
  )
}
Login.displayName = 'LoginPage'

export default Login
