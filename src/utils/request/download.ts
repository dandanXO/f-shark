import { Message } from '@arco-design/web-react'
import { AxiosResponse } from 'axios'
import useLocale from '@/utils/useLocale'

//下载excel文件
export function downloadExcel(response: AxiosResponse) {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const t = useLocale()
  //直接下载
  let filename = response.headers['content-disposition']
    ? decodeURI(
        response.headers['content-disposition'].split(';')[1].split('=')[1]
      )
    : String(new Date().getTime())
  // 兼容safari的filename
  filename = filename.replace("UTF-8''", '').replace("utf-8''", '')
  Message.success(t['table.downloadSuccessful'])
  const blob = new Blob([response.data], {
    type: 'application/vnd.ms-excel',
  })
  const a_dom = document.getElementById('exportExcel') as HTMLAnchorElement
  a_dom.download = filename
  a_dom.href = window.URL.createObjectURL(blob)
  a_dom.click()
}
