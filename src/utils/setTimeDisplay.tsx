import React from 'react'
import dayjs from '@/utils/timeZone'
export const setTimeDisplay = (timeStamp) => {
  if (!timeStamp) return '-'
  return (
    <>
      <div style={{ whiteSpace: 'nowrap' }}>
        {dayjs(timeStamp).format('YYYY-MM-DD')}
      </div>
      <div>{dayjs(timeStamp).format('HH:mm:ss')}</div>
    </>
  )
}
