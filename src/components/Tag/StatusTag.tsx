import React, { forwardRef } from 'react'
import { Tag } from '@arco-design/web-react'

/* 状态标签 */
function StatusTag({ value, ...rest }, ref) {
  let text = ''
  let color = ''
  switch (value) {
    case 0:
      text = '正常'
      color = 'green'
      break
    case 1:
      text = '禁用'
      color = 'orange'
      break
    case 2:
      text = '已删除'
      color = 'red'
      break
    default:
      text = ''
      break
  }
  return text ? (
    <Tag ref={ref} {...rest} color={color}>
      {text}
    </Tag>
  ) : null
}

export default forwardRef(StatusTag)
