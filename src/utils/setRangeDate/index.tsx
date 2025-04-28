import { dateType } from './enum'
import dayjs from '@/utils/timeZone'
export function setRangePickerDate(dateType: dateType) {
  switch (dateType) {
    case 'Yesterday':
      return [
        dayjs().subtract(1, 'days').startOf('d').valueOf(),
        dayjs().subtract(1, 'days').endOf('d').valueOf(),
      ]

    case 'Today':
      return [dayjs().startOf('d').valueOf(), dayjs().endOf('d').valueOf()]

    case '3Days':
      return [
        dayjs().subtract(2, 'days').startOf('d').valueOf(),
        dayjs().endOf('d').valueOf(),
      ]

    case 'ThisMonth':
      return [dayjs().startOf('M').valueOf(), dayjs().endOf('M').valueOf()]

    case 'LastMonth':
      return [
        dayjs().subtract(1, 'month').startOf('M').valueOf(),
        dayjs().subtract(1, 'month').endOf('M').valueOf(),
      ]
    case 'initialDay':
      // do nothing
      break
  }
}
