import useLocale from '@/utils/useLocale'
import locale from './locale'
import React, { useState } from 'react'
import useForm from '@arco-design/web-react/es/Form/useForm'
import styles from './styles/index.module.less'
import {
  Button,
  DatePicker,
  Form,
  Grid,
  Input,
  Select,
  Message,
  InputNumber,
} from '@arco-design/web-react'
import dayjs from '@/utils/timeZone'
import { IconMinus } from '@arco-design/web-react/icon'
import { MemberListSearchProps, defaultRangePickerValue } from './constants'
import { useRequest } from 'ahooks'
import { exportMemberList, getVipLevelList } from './api'
import { IVipLevelList } from './api/types'
import eventBus from '@/utils/eventBus'
const Col = Grid.Col
const Row = Grid.Row
const FormItem = Form.Item

function SearchForm({
  onSubmit,
  current,
  size,
}: {
  onSubmit: React.Dispatch<MemberListSearchProps>
  current: number
  size: number
}) {
  const t = useLocale(locale)
  const [form] = useForm()
  const [registerRangePicker, setRegisterRangePicker] = useState(
    defaultRangePickerValue
  ) as any
  const [vipLevelList, setVipLevelList] = useState<any>()
  const [visibleVipLevelList, setVisibleVipLevelList] = useState<boolean>(true)

  useRequest(async () => {
    const { data } = await getVipLevelList()
    data.unshift({ level: 0, levelName: 'V0' })
    setVipLevelList(
      data.map((item: IVipLevelList) => ({
        value: item.level,
        label: item.levelName.replace('V', 'VIP'),
      }))
    )
  })

  const handleRegisterRangePicker = (_, date) => {
    setRegisterRangePicker(date)
  }

  const handleSubmit = () => {
    const values = form.getFieldsValue() as {
      memberUserName: string
      selectedVipList: number[]
      timeType: number
      rechargeAmountBegin: number
      rechargeAmountEnd: number
    }
    console.log(
      registerRangePicker[0].valueOf(),
      registerRangePicker[1].endOf('d').valueOf()
    )

    const searchParam: MemberListSearchProps = {
      statisticBeginDate: Number(
        dayjs(registerRangePicker[0]).format('YYYYMMDD')
      ),
      statisticEndDate: Number(
        dayjs(registerRangePicker[1]).format('YYYYMMDD')
      ),
      vipLevels: values.selectedVipList,
      memberUserName: values.memberUserName,
      beginTime: Number(dayjs(registerRangePicker[0]).valueOf()),
      endTime: Number(dayjs(registerRangePicker[1]).endOf('day').valueOf()),
      timeType: values.timeType,
      rechargeAmountBegin: values.rechargeAmountBegin,
      rechargeAmountEnd: values.rechargeAmountEnd,
    }
    onSubmit(searchParam)
  }

  const handleReset = () => {
    form.resetFields()
    setRegisterRangePicker(defaultRangePickerValue)
    console.log(
      Number(dayjs(defaultRangePickerValue[0]).format('YYYYMMDD')),
      Number(dayjs(defaultRangePickerValue[1]).format('YYYYMMDD'))
    )

    onSubmit({
      statisticBeginDate: Number(
        dayjs(defaultRangePickerValue[0]).format('YYYYMMDD')
      ),
      statisticEndDate: Number(
        dayjs(defaultRangePickerValue[1]).format('YYYYMMDD')
      ),
      beginTime: Number(defaultRangePickerValue[0]),
      endTime: Number(defaultRangePickerValue[1]),
      timeType: 1,
      memberUserName: '',
    })
    setVisibleVipLevelList(true)
  }

  const handleExport = () => {
    const values = form.getFieldsValue() as {
      memberUserName: string
      selectedVipList: number[]
      timeType: number
    }

    const exportParams = {
      memberUserName: values.memberUserName,
      beginTime: dayjs(registerRangePicker[0]).valueOf(),
      endTime: dayjs(registerRangePicker[1]).endOf('day').valueOf(),
      statisticBeginDate: Number(
        dayjs(registerRangePicker[0]).format('YYYYMMDD')
      ),
      statisticEndDate: Number(
        dayjs(registerRangePicker[1]).format('YYYYMMDD')
      ),
      vipLevels: values.selectedVipList,
      timeType: values.timeType,
      size,
      current,
    }
    exportMemberList(exportParams)
    Message.info(t['search.exportSuccess'])
    eventBus.emit('refetchDownloadList', {})
  }

  return (
    <div className={styles['form-wrapper']}>
      <Form
        form={form}
        initialValues={{
          timeType: 1,
        }}
        className={styles['form']}
        wrapperCol={{ span: 24 }}
      >
        <Row gutter={10}>
          <Col span={8} style={{ lineHeight: '35px' }}>
            <FormItem field="timeType">
              <Select
                style={{ width: 145 }}
                defaultValue={t['memberList.columns.registerTime']}
                options={[
                  { value: 1, label: t['memberList.columns.registerTime'] },
                  { value: 2, label: t['memberList.columns.firstDepositTime'] },
                  { value: 3, label: t['memberList.search.depositTime'] },
                  { value: 4, label: t['memberList.columns.lastLoginTime'] },
                ]}
                onChange={(value) => {
                  if (value === 1) setVisibleVipLevelList(true)
                  else setVisibleVipLevelList(false)
                }}
              ></Select>
            </FormItem>
          </Col>

          <Col span={12}>
            <DatePicker.RangePicker
              style={{ width: 280, marginBottom: 24, marginRight: 24 }}
              disabledDate={(date) => dayjs(date).isAfter(dayjs())}
              value={registerRangePicker}
              onChange={handleRegisterRangePicker}
              timezone="Etc/GMT-7"
            />
          </Col>
        </Row>
        <div>
          <Row gutter={10}>
            <Col span={8}>
              <FormItem
                label={t['menu.members.memberAccount']}
                labelCol={{ span: 8 }}
                wrapperCol={{ span: 16 }}
                labelAlign="left"
                field="memberUserName"
              >
                <Input width={100} allowClear />
              </FormItem>
            </Col>
          </Row>
        </div>
        {visibleVipLevelList && (
          <div>
            <Row gutter={10}>
              <Col span={8}>
                <FormItem
                  label={t['memberList.columns.vipLevel']}
                  field="selectedVipList"
                >
                  <Select
                    style={{ minWidth: 120, maxWidth: 240 }}
                    options={vipLevelList}
                    mode={'multiple'}
                    allowClear
                  ></Select>
                </FormItem>
              </Col>
            </Row>
          </div>
        )}
        <div>
          <Row gutter={10}>
            <Col span={8}>
              <FormItem
                label={t['memberList.columns.rechargeAmount']}
                field="rechargeAmountBegin"
              >
                <InputNumber
                  style={{ width: '70%', marginRight: 8 }}
                  hideControl
                  min={0}
                  max={1000000000000}
                />
              </FormItem>
            </Col>

            <Col span={8}>
              <IconMinus
                style={{
                  color: 'var(--color-text-1)',
                  marginTop: 8,
                  marginLeft: -68,
                }}
              />
            </Col>

            <Col span={8}>
              <FormItem field="rechargeAmountEnd" style={{ marginLeft: -68 }}>
                <InputNumber
                  style={{ width: '70%', marginLeft: 8 }}
                  hideControl
                  min={0}
                  max={1000000000000}
                />
              </FormItem>
            </Col>
          </Row>
        </div>
      </Form>
      <div className={styles['right-button']}>
        <Row gutter={24}>
          <Col span={8}>
            <Button type="primary" onClick={handleSubmit}>
              {t['memberList.search']}
            </Button>
          </Col>
          <Col span={8}>
            <Button onClick={handleReset}>{t['memberList.reset']}</Button>
          </Col>
          <Col span={8}>
            <Button type="primary" onClick={handleExport}>
              {t['memberList.export']}
            </Button>
          </Col>
        </Row>
      </div>
    </div>
  )
}

export default SearchForm
