import React from 'react'
import { Breadcrumb } from '@arco-design/web-react'
import { Link, useLocation, useParams } from 'react-router-dom'

export default function Breadcrumbs() {
  const { pathname } = useLocation()
  const { memberId } = useParams()

  const items: Array<{ label: string; to?: string }> = [
    { label: '會員管理', to: '/agent/members' },
  ]

  if (pathname.includes('/games')) {
    items.push({
      label: '遊戲輸贏明細',
      to: memberId ? `/agent/members/${memberId}/games` : undefined,
    })
  }
  if (pathname.includes('/orders')) {
    items.push({ label: '指定遊戲' })
  }

  return (
    <Breadcrumb>
      {items.map((it, idx) => (
        <Breadcrumb.Item key={idx}>
          {it.to ? <Link to={it.to}>{it.label}</Link> : it.label}
        </Breadcrumb.Item>
      ))}
    </Breadcrumb>
  )
}
