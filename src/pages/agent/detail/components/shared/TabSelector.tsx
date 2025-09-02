import React from 'react'
import { Tabs } from '@arco-design/web-react'
import styles from './TabSelector.module.less'

const TabPane = Tabs.TabPane

interface TabOption {
  key: string
  title: string
}

interface TabSelectorProps {
  activeTab: string
  onChange: (key: string) => void
  options: TabOption[]
  className?: string
}

const TabSelector: React.FC<TabSelectorProps> = ({
  activeTab,
  onChange,
  options,
  className = '',
}) => {
  return (
    <Tabs
      activeTab={activeTab}
      onChange={onChange}
      className={`${styles.tabSelector} ${className}`}
    >
      {options.map((option) => (
        <TabPane key={option.key} title={option.title} />
      ))}
    </Tabs>
  )
}

export default TabSelector
