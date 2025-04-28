import React from 'react'
import { Button, ButtonProps } from '@arco-design/web-react'

interface ButtonTagProps {
  tag: 'edit' | 'off' | 'start' | 'delete'
}
export function ButtonTag(props: ButtonProps & ButtonTagProps, ref) {
  const { tag, ...rest } = props
  const Buttons = [
    {
      key: 'edit',
      status: 'default',
      text: '编辑',
    },
    {
      key: 'off',
      status: 'warning',
      text: '停用',
    },
    {
      key: 'start',
      status: 'success',
      text: '启用',
    },
    {
      key: 'delete',
      status: 'danger',
      text: '删除',
    },
  ] as const
  const status = Buttons.find((item) => item.key === tag)?.status
  const text = Buttons.find((item) => item.key === tag)?.text
  return status === 'default' ? (
    <Button type="primary" {...rest}>
      {props.children || text}
    </Button>
  ) : (
    <Button status={status} {...rest}>
      {props.children || text}
    </Button>
  )
}
