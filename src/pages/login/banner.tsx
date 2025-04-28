import React from 'react'
import { Carousel } from '@arco-design/web-react'
import useLocale from '@/utils/useLocale'
import locale from './locale'
import styles from './style/index.module.less'

import bannerIMG from '@/assets/banner.png'

export default function LoginBanner() {
  const t = useLocale(locale)
  const data = [
    {
      slogan: t['login.form.proxyManagementSystem'],
      image: bannerIMG,
    },
  ]
  return (
    <Carousel className={styles.carousel} animation="fade">
      {data.map((item, index) => (
        <div key={`${index}`}>
          <div className={styles['carousel-item']}>
            <div className={styles['carousel-title']}>{item.slogan}</div>
          </div>
        </div>
      ))}
    </Carousel>
  )
}
