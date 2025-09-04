import { useState, useMemo, useCallback } from 'react'
// components
import { Button, Card, Message, Typography } from '@arco-design/web-react'
// t
import locale from './locale'
// utils
import useLocale from '@/utils/useLocale'
// constants
// hooks
import { useRequest } from 'ahooks'
import useForm from '@arco-design/web-react/es/Form/useForm'
// cache
import { localCache } from '@fenix/sdk/dist/utils/cache'
// styles
import styles from './styles/index.module.less'
import PasswordModal, { PasswordModalProps } from './password-modal'
import { getBindPhone, getIsBindPhone, getResetPassword } from './api'
import { reactClassNameJoin } from '@/utils/className'
import BindPhoneModal, { BindPhoneModalProps } from './bindPhone-modal'
import useStorage from '@/utils/useStorage'
// title
const { Title } = Typography

function FundDetails() {
  // t
  const t = useLocale(locale)
  const [_, setUserStatus] = useStorage('userStatus')

  // 表单
  const [form] = useForm()
  // 获取是否绑定过手机号
  const { data: isBindPhone } = useRequest(async () => {
    const { data } = await getIsBindPhone()
    return data
  })

  // 绑定手机号
  const [bindPhoneModalData, setBindPhoneModalData] =
    useState<BindPhoneModalProps | null>()
  // 修改密码
  const [passwordModalData, setPasswordModalData] =
    useState<PasswordModalProps | null>()

  // 关闭密码弹窗
  const handlePasswordCancelModal = useCallback(() => {
    setPasswordModalData({
      ...passwordModalData,
      visiable: false,
    })
    setBindPhoneModalData({
      ...bindPhoneModalData,
      visiable: false,
    })
    form.resetFields()
  }, [form])

  // 登出
  function logout() {
    setUserStatus('logout')
    localCache.clearCache(['lang', 'login', 'endpoint'])
    window.location.href = '/login?_=' + new Date().getTime()
  }

  // 提交密码弹窗
  const handlePasswordSubmitModal = useCallback(async () => {
    const res = await form.validate()

    if (res.newPwd !== res.confirmNewPwd) {
      Message.error(t['navbar.inconsistentPassword'])
      return
    }

    const { data: isSuccess } = await getResetPassword({
      oldPwd: res.oldPwd,
      newPwd: res.newPwd,
    })

    if (isSuccess) {
      Message.success(t['message.successfullyModified'])
      logout()
    } else {
      Message.error(t['navbar.existingPasswordIncorrect'])
    }
  }, [handlePasswordCancelModal, form, t])

  // 提交绑定手机号弹窗
  const handleBindPhoneSubmit = useCallback(async () => {
    const res = await form.validate()

    const { data: isSuccess } = await getBindPhone({
      telArea: '+86',
      telephone: res.telephone,
      code: res.code,
    })

    if (isSuccess) {
      Message.success(t['message.successfullyModified'])
    } else {
      Message.error(t['navbar.existingPasswordIncorrect'])
    }
  }, [handlePasswordCancelModal, form, t])

  // 重命名内部函数以避免混淆
  function onButtonClick(key) {
    if (key === 'phone') {
      setBindPhoneModalData({
        ...bindPhoneModalData,
        visiable: true,
      })
    } else {
      setPasswordModalData({
        ...passwordModalData,
        visiable: true,
      })
    }
  }

  const user = localCache.getCache('user')
  const handleChatwoot = () => {
    if (window && window.$chatwoot) {
      if (user) {
        window.$chatwoot.setUser(`${user.id}`, { name: user.userName })
      }
      window.$chatwoot.toggle('open')
    } else {
      Message.error('Chatwoot is not available')
    }
  }

  return (
    <Card className={styles['card']}>
      <Title heading={5}>{'安全中心'}</Title>
      <div className={styles['content']}>
        <div
          className={reactClassNameJoin(
            styles['change_password_card'],
            styles['card_item']
          )}
        >
          <div className={styles['card_left']}>
            <i />
            <div className={styles['card_left_tips']}>
              <p>{'修改登录密码'}</p>
              <p>{'修改登录密码，定期修改有利于账户安全'}</p>
            </div>
          </div>
          <Button
            type="primary"
            onClick={() => onButtonClick('password')}
            className={styles['button']}
          >
            修改
          </Button>
        </div>
        <div
          className={reactClassNameJoin(
            styles['phone_card'],
            styles['card_item']
          )}
        >
          <div className={styles['card_left']}>
            <i />
            <div className={styles['card_left_tips']}>
              <p>{'手机验证'}</p>
              <p>{'绑定手机，用于接收短信验证码'}</p>
            </div>
          </div>
          <Button
            className={reactClassNameJoin(
              styles['button'],
              isBindPhone ? styles['disable-button'] : ''
            )}
            type={isBindPhone ? 'secondary' : 'primary'}
            onClick={() => onButtonClick('phone')}
            disabled={isBindPhone}
          >
            {isBindPhone ? '已绑定' : '绑定'}
          </Button>
        </div>
      </div>
      <PasswordModal
        form={form}
        {...passwordModalData}
        onSubmitModal={handlePasswordSubmitModal}
        onCancelModal={handlePasswordCancelModal}
      />
      <BindPhoneModal
        form={form}
        {...bindPhoneModalData}
        onSubmitModal={handleBindPhoneSubmit}
        onCancelModal={handlePasswordCancelModal}
        handleChatwoot={handleChatwoot}
      />
    </Card>
  )
}

export default FundDetails
