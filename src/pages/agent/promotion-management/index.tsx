import React, { useMemo, useRef, useState } from 'react'
import {
  Table,
  Card,
  Modal,
  Input,
  Message,
  Typography,
  Select,
} from '@arco-design/web-react'
import locale from './locale'
import styles from './styles/index.module.less'
import { Form, Button } from '@arco-design/web-react'
import useLocale from '@/utils/useLocale'
import { getSponsoredLinksColumns, getSponsoredPromoteLink } from './constants'
import { IconPlus } from '@arco-design/web-react/icon'
import {
  addSponsoredLinks,
  checkSponsoredLinks,
  editSponsoredLinks,
  getSponsoredLinksList,
} from './api'
import {
  ISponsoredLinksListRequest,
  ISponsoredLinksListResponse,
} from './api/types'
import { usePagination } from 'ahooks'
import useForm from '@arco-design/web-react/es/Form/useForm'
import QRModal from './qr-modal'
import dayjs from '@/utils/timeZone'
import { QRCodeCanvas } from 'qrcode.react'

const { Title } = Typography
const { Option } = Select

export type SponsoredLinksListSearchProps = Omit<
  ISponsoredLinksListRequest,
  'size' | 'current' | 'userId'
>

/**
 * 推广链接管理组件
 * 用于展示、添加、编辑和导出推广链接
 */
/**
  // 使用React状态管理推广链接数据
 * 推广管理组件
 * 用于管理推广链接，包括添加、编辑、导出和查看二维码等功能
 */
function PromotionManagement() {
  const [SponsoredLinks, setSponsoredLinks] =
    // 获取本地化文本
    React.useState<ISponsoredLinksListResponse>({
      /**
       * 表格操作回调函数
       * @param record - 推广链接记录
       * @param type - 操作类型（qrco: 显示二维码, edit: 编辑, export: 导出）
       */
      id: 0,
      remark: '',
    })
  const t = useLocale(locale)
  const tableCallback = async (
    record: ISponsoredLinksListResponse,
    type: string
  ) => {
    setSponsoredLinks(record)
    if (type === 'qrco') {
      setQrcodeVisible(true)
    }
    if (type === 'edit') {
      setType(1)
      form.setFieldValue('remark', record.remark)
      setVisible(true)
    }
    if (type === 'download') {
      setTimeout(() => {
        downloadQRCode()
      }, 500)
    }
  }
  const [qrcodeVisible, setQrcodeVisible] = useState(false)
  const [visible, setVisible] = React.useState(false)
  const [type, setType] = React.useState(0)
  const [loading1, setLoading1] = React.useState(false)
  const [dateType, setDateType] = useState('all')
  const [searchDate, setSearchDate] = useState<{}>()
  const qrDownloadRef = useRef(null)

  const handleChange = (value) => {
    setDateType(value)
    setDate(value)
  }

  const setDate = (value) => {
    let startTime, endTime
    if (value === 'today') {
      startTime = dayjs().startOf('d').valueOf()
      endTime = dayjs().endOf('d').valueOf()
    } else if (value === 'yesterday') {
      startTime = dayjs().subtract(1, 'day').startOf('d').valueOf()
      endTime = dayjs().subtract(1, 'day').endOf('d').valueOf()
    } else if (value === 'thisMonth') {
      startTime = dayjs().startOf('M').valueOf()
      endTime = dayjs().endOf('M').valueOf()
    } else if (value === 'lastMonth') {
      startTime = dayjs().subtract(1, 'month').startOf('M').valueOf()
      endTime = dayjs().subtract(1, 'month').endOf('M').valueOf()
    }
    if (value === 'all') setSearchDate({})
    else setSearchDate({ startTime: startTime, endTime: endTime })
  }
  const columns = useMemo(
    () => getSponsoredLinksColumns(t, tableCallback),
    [t, tableCallback, SponsoredLinks]
  )

  const [form] = useForm()

  const handleSubmit = async () => {
    try {
      const values = await form.validate()
      if (type) {
        editSponsoredLinks({
          remark: values.remark,
          id: SponsoredLinks.id,
        })
          .then(() => {
            Message.success(t['table.editSuccess'])
          })
          .catch((err) => {
            Message.error(err.message)
          })
          .finally(() => {
            setVisible(false)
            refresh()
          })
      } else {
        addSponsoredLinks({
          remark: values.remark,
        })
          .then(() => {
            Message.success(t['table.addSuccess'])
          })
          .catch((err) => {
            Message.error(err.message)
          })
          .finally(() => {
            setVisible(false)
            refresh()
          })
      }
    } catch (err) {}
  }

  const addPlan = async () => {
    form.resetFields()
    form.setFieldValue('remark', '')
    setType(0)
    const data = await checkSponsoredLinks()
    if (data) {
      setVisible(true)
    } else {
      Message.success(t['menu.manage.noPromotionLinkAvailable'])
    }
  }
  const { data, loading, pagination, refresh } = usePagination(
    async ({ current, pageSize }) => {
      const res = await getSponsoredLinksList({
        ...searchDate,
        current,
        size: pageSize,
      })
      return {
        total: res.data.total,
        list: res.data.records,
      }
    },
    {
      defaultPageSize: 10,
      defaultCurrent: 1,
      loadingDelay: 100,
      refreshDeps: [searchDate],
    }
  )
  const downloadQRCode = () => {
    //igored
    if (qrDownloadRef.current) {
      const canvas = qrDownloadRef.current.querySelector('canvas')
      const image = canvas.toDataURL('image/jpg')
      const link = document.createElement('a')
      link.href = image
      link.download = 'qrcode.jpg'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  return (
    <Card style={{ minHeight: '80vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex' }}>
          <Title heading={5}>{t['menu.agent.link-manage']}</Title>
          {/* <Select
            value={dateType}
            onChange={handleChange}
            style={{ width: 100, marginLeft: 20 }}
          >
            <Option value="all">{t['dateFilter.all']}</Option>
            <Option value="today">{t['dateFilter.today']}</Option>
            <Option value="yesterday">{t['dateFilter.yesterday']}</Option>
            <Option value="thisMonth">{t['dateFilter.thisMonth']}</Option>
            <Option value="lastMonth">{t['dateFilter.lastMonth']}</Option>
          </Select> */}
        </div>
        <Button onClick={addPlan} type="primary" icon={<IconPlus />}>
          {t['menu.manage.newLink']}
        </Button>
      </div>
      <div className={styles['table-container']}>
        <Table
          rowKey="id"
          border
          borderCell
          scroll={{
            y: 500,
          }}
          loading={loading}
          pagination={{
            ...pagination,
            sizeCanChange: true,
            showTotal: true,
            pageSizeChangeResetCurrent: true,
            showJumper: true,
          }}
          columns={columns}
          data={data && data.list}
        />
      </div>
      <QRModal
        visiable={qrcodeVisible}
        link={getSponsoredPromoteLink(SponsoredLinks.promoteLink)}
        setVisible={setQrcodeVisible}
      />
      <Modal
        title={`${type ? t['menu.manage.modify'] : t['menu.manage.newLink']}`}
        visible={visible}
        style={{ width: 640 }}
        footer={
          <>
            <Button
              onClick={() => {
                setVisible(false)
              }}
            >
              {t['table.cancel']}
            </Button>
            <Button loading={loading1} onClick={handleSubmit} type="primary">
              {t['table.confirm']}
            </Button>
          </>
        }
        onCancel={() => {
          setVisible(false)
        }}
      >
        <Form layout="inline" form={form} style={{ width: 600 }}>
          <Form.Item
            rules={[
              {
                required: true,
                message: t['sponsoredLinksTable.message.remarkEmpty'],
              },
            ]}
            label={t['menu.members.remark']}
            labelAlign="left"
            field="remark"
            initialValue={type ? SponsoredLinks.remark : ''}
          >
            <Input.TextArea
              allowClear
              showWordLimit
              maxLength={20}
              autoSize={{ minRows: 2, maxRows: 6 }}
              style={{ width: 450 }}
              placeholder={t['sponsoredLinksTable.message.tips']}
            />
          </Form.Item>
        </Form>
      </Modal>
      <div ref={qrDownloadRef} style={{ display: 'none', opacity: 0 }}>
        <QRCodeCanvas
          value={getSponsoredPromoteLink(SponsoredLinks.promoteLink)}
        />
      </div>
    </Card>
  )
}

export default PromotionManagement
