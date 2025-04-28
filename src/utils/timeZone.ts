import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import timezone from 'dayjs/plugin/timezone'
import isoWeek from 'dayjs/plugin/isoWeek'
import weekOfYear from 'dayjs/plugin/weekOfYear'

dayjs.extend(utc)
dayjs.extend(timezone)
dayjs.extend(isoWeek)
dayjs.extend(weekOfYear)

export default function dayjsTimezone(
  date?: string | number | Date,
  timeFormat?: string
) {
  return dayjs(date, timeFormat).tz('Etc/GMT-7')
}
