import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import timezone from 'dayjs/plugin/timezone'
import relativeTime from 'dayjs/plugin/relativeTime'
import updateLocale from 'dayjs/plugin/updateLocale'
import weekOfYear from 'dayjs/plugin/weekOfYear'
import isoWeek from 'dayjs/plugin/isoWeek'
import { localCache } from '@fenix/sdk/dist/utils/cache'
import 'dayjs/locale/en-gb'
import weekYearAndWeek from 'dayjs/plugin/weekYear'

dayjs.locale('en-gb') // 设置为英国英语

// 扩展 dayjs 以支持 UTC 时间
dayjs.extend(utc)

// 扩展 dayjs 以支持时区转换
dayjs.extend(timezone)

// 扩展 dayjs 以支持本地化设置的更新
dayjs.extend(updateLocale)

// 扩展 dayjs 以支持相对时间（例如，“2 小时前”）
dayjs.extend(relativeTime)

// 扩展 dayjs 以支持年内周数的计算
dayjs.extend(weekOfYear)

// 扩展 dayjs 以支持 ISO 周数的计算
dayjs.extend(isoWeek)

// 设置 dayjs 的默认语言为英文
dayjs.locale('en')

// 更新英文的本地化设置，将周一设置为一周的第一天
dayjs.updateLocale('en', {
  weekStart: 1, // Monday is the first day of the week
})

dayjs.extend(weekYearAndWeek)

const utcToIanaMap = {
  'UTC-12': 'Etc/GMT+12',
  'UTC-11': 'Etc/GMT+11',
  'UTC-10': 'Etc/GMT+10',
  'UTC-9': 'Etc/GMT+9',
  'UTC-8': 'Etc/GMT+8',
  'UTC-7': 'Etc/GMT+7',
  'UTC-6': 'Etc/GMT+6',
  'UTC-5': 'Etc/GMT+5',
  'UTC-4': 'Etc/GMT+4',
  'UTC-3': 'Etc/GMT+3',
  'UTC-2': 'Etc/GMT+2',
  'UTC-1': 'Etc/GMT+1',
  'UTC+0': 'Etc/GMT0',
  'UTC+1': 'Etc/GMT-1',
  'UTC+2': 'Etc/GMT-2',
  'UTC+3': 'Etc/GMT-3',
  'UTC+4': 'Etc/GMT-4',
  'UTC+5': 'Etc/GMT-5',
  'UTC+6': 'Etc/GMT-6',
  'UTC+7': 'Etc/GMT-7',
  'UTC+8': 'Etc/GMT-8',
  'UTC+9': 'Etc/GMT-9',
  'UTC+10': 'Etc/GMT-10',
  'UTC+11': 'Etc/GMT-11',
  'UTC+12': 'Etc/GMT-12',
}
const languageMap = {
  'zh-CN': 'zh-cn',
  'en-US': 'en',
  'vi-VN': 'vi',
}
function dayjsSettings(date?: string | number | Date, timeFormat?: string) {
  const currentLang = localCache.getCache('lang')
  const dayjsLang = languageMap[currentLang]
  dayjs.locale(dayjsLang)
  dayjs.updateLocale(dayjsLang, {
    weekStart: 1, // Monday is the first day of the week
  })
  const defaultTimezone = localCache.getCache('user')?.timezone || 'UTC+8' // 没设置默认北京时间
  const ianaDefaultTimezone = utcToIanaMap[defaultTimezone]
  return dayjs(date, timeFormat).tz(ianaDefaultTimezone)
}

export const defaultTimezone =
  utcToIanaMap[localCache.getCache('user')?.timezone || 'UTC+8']

export const handlePreviousDate = (form, dateType, dateTypeProps) => {
  const type = dateTypeProps[dateType]
  if (type.picker === 'week') {
    const currentDate = form.getFieldValue('week')
    const previousDate = dayjs(currentDate, 'gggg-wo')
      .tz('Etc/GMT-7')
      .subtract(1, 'week')
    form.setFieldValue('week', previousDate)
  } else {
    const currentDate = form.getFieldValue(type.picker)
    const previousDate = new Date(currentDate)
    if (type.type === 'day') {
      previousDate.setDate(previousDate.getDate() - 1)
    } else if (type.type === 'month') {
      previousDate.setMonth(previousDate.getMonth() - 1)
    }

    let formattedDate
    if (type.format === 'YYYY-MM-DD') {
      formattedDate = previousDate.toISOString().split('T')[0]
    } else if (type.format === 'YYYY-MM') {
      formattedDate = previousDate.toISOString().split('T')[0].slice(0, 7)
    }
    form.setFieldValue(type.picker, formattedDate)
  }
}

export const handleNextDate = (form, dateType, dateTypeProps) => {
  const type = dateTypeProps[dateType]
  if (type.picker === 'week') {
    const currentDate = form.getFieldValue('week')
    // 如果当前日期是本周最后一天，则不执行下一个日期的操作
    if (
      dayjs(undefined, 'gggg-wo').tz('Etc/GMT-7').format('gggg-wo') ===
      dayjs(currentDate).tz('Etc/GMT-7').format('gggg-wo')
    ) {
      return
    }
    const nextDate = dayjs(currentDate).tz('Etc/GMT-7').add(1, 'week')
    form.setFieldValue('week', nextDate)
  } else {
    const currentDate = form.getFieldValue(type.picker)
    let nextDate = new Date(currentDate)

    if (type.type === 'day') {
      nextDate.setDate(nextDate.getDate() + 1)
    } else if (type.type === 'month') {
      nextDate.setMonth(nextDate.getMonth() + 1)
    }

    // 获取今天的日期
    const today = new Date()

    let formattedDate
    if (type.format === 'YYYY-MM-DD') {
      // 如果 nextDate 超过了今天，就将 nextDate 设置为今天
      if (nextDate > today) {
        nextDate = today
      }
      formattedDate = nextDate.toISOString().split('T')[0]
    } else if (type.format === 'YYYY-MM') {
      // 如果 nextDate 的月份超过了当前月份，就将 nextDate 设置为当前月份
      if (
        nextDate.getFullYear() > today.getFullYear() ||
        (nextDate.getFullYear() === today.getFullYear() &&
          nextDate.getMonth() > today.getMonth())
      ) {
        nextDate.setMonth(today.getMonth())
        nextDate.setFullYear(today.getFullYear())
      }
      formattedDate = nextDate.toISOString().split('T')[0].slice(0, 7)
    }

    form.setFieldValue(type.picker, formattedDate)
  }
}

export default dayjsSettings
