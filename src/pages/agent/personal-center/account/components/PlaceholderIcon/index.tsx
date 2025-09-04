import React from 'react'
import styles from './style.module.less'

const PlaceholderIcon = ({ icon = 'user', color = 'black' }) => {
  return (
    <div className={styles.placeholderIcon} style={{ background: color }}>
      <i className={styles[icon]}></i>
    </div>
  )
}

export default PlaceholderIcon
