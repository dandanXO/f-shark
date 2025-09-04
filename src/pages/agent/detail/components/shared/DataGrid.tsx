import React from 'react'
import styles from './DataGrid.module.less'

interface DataGridProps {
  children: React.ReactNode
  className?: string
}

const DataGrid: React.FC<DataGridProps> = ({ children, className = '' }) => {
  return (
    <div className={`${styles.dataGrid} ${className}`}>
      {children}
    </div>
  )
}

export default DataGrid
