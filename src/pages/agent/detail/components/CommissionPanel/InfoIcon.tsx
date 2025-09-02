import React from 'react'
import styles from './InfoIcon.module.less'

interface InfoIconProps {
  className?: string
}

const InfoIcon: React.FC<InfoIconProps> = ({ className = '' }) => {
  return (
    <div className={`${styles.infoIcon} ${className}`}>
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="8" cy="8" r="7" fill="#1890ff" stroke="none" />
        <path
          d="M8 4C8.55228 4 9 4.44772 9 5C9 5.55228 8.55228 6 8 6C7.44772 6 7 5.55228 7 5C7 4.44772 7.44772 4 8 4Z"
          fill="white"
        />
        <path d="M7 7H9V12H7V7Z" fill="white" />
      </svg>
    </div>
  )
}

export default InfoIcon
