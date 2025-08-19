import { Form, Input, Checkbox, Button, Space } from '@arco-design/web-react'
import { FormInstance } from '@arco-design/web-react/es/Form'
import { IconLock, IconUser } from '@arco-design/web-react/icon'
import React, { useEffect, useRef, useState } from 'react'
import useStorage from '@/utils/useStorage'
import useLocale from '@/utils/useLocale'
import locale from './locale'
import styles from './style/index.module.less'
import { login } from '@/pages/login/api'
import { localCache } from '@fenix/sdk/dist/utils/cache'
import GeetestCaptcha from '@/components/Captcha'
import { checkDomains } from '@/utils/domain'
import { reportDomain } from '@/service/common'
import { useHistory } from 'react-router-dom'

export default function LoginForm() {
  const formRef = useRef<FormInstance>()
  const [errorMessage, setErrorMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [loginParams, setLoginParams, removeLoginParams] =
    useStorage('loginParams')
  const [showCaptcha, setShowCaptcha] = useState(false)
  const [password, setPassword] = useState<string>()
  const [userName, setUserName] = useState<string>()

  const t = useLocale(locale)

  const [rememberPassword, setRememberPassword] = useState(!!loginParams)

  const history = useHistory()

  const handle = (captcha) => {
    captcha
      .onReady(function () {
        captcha.showCaptcha()
      })
      .onSuccess(async function () {
        const result = captcha.getValidate()
        const validate = {
          userName: userName,
          password: password,
          captchaOutput: result.captcha_output,
          genTime: result.gen_time,
          lotNumber: result.lot_number,
          passToken: result.pass_token,
        }
        captcha.reset()
        captcha.destroy()
        const res = await login(validate)
        if (res.code === 0) {
          const {
            data: { token },
          } = res
          localCache.setCache('token', token)
          localCache.setCache('user', res.data)
          afterLoginSuccess({ userName: { userName }, password: { password } })
        }
      })
      .onClose(function () {
        captcha.reset()
        captcha.destroy()
      })
  }
  function afterLoginSuccess(params) {
    // 记住密码
    if (rememberPassword) {
      setLoginParams(JSON.stringify(params))
    } else {
      removeLoginParams()
    }
    // 记录登录状态
    localStorage.setItem('userStatus', 'login')
    // 跳转首页
    history.push('/')
  }

  async function handleLogin(params) {
    setErrorMessage('')
    setLoading(true)
    try {
      const res = await login(params)
      if (res.code === 3046) {
        setUserName(params.userName)
        setPassword(params.password)
        setShowCaptcha(true)
      } else {
        const {
          data: { token },
        } = res
        console.log(res)
        localCache.setCache('token', token)
        localCache.setCache('user', res.data)
        afterLoginSuccess(params)
        // 上报域名
        const needReportedDomains = await checkDomains()
        const domains = needReportedDomains.map((item) => item.domain)
        domains.length && (await reportDomain({ domain: domains }))
      }
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  function onSubmitClick() {
    setShowCaptcha(false)
    formRef.current.validate().then((values) => {
      handleLogin(values)
    })
  }

  // 读取 localStorage，设置初始值
  useEffect(() => {
    const rememberPassword = !!loginParams
    setRememberPassword(rememberPassword)
    if (formRef.current && rememberPassword) {
      const parseParams = JSON.parse(loginParams)
      formRef.current.setFieldsValue(parseParams)
    }
  }, [loginParams])

  return (
    <div className={styles['login-form-wrapper']}>
      <div className={styles['login-form-title']}>{t['login.form.title']}</div>
      {/* <div className={styles['login-form-sub-title']}>
        {t['login.form.title']}
      </div> */}
      <div className={styles['login-form-error-msg']}>{errorMessage}</div>
      <Form
        className={styles['login-form']}
        layout="vertical"
        ref={formRef}
        initialValues={{ userName: '', password: '' }}
      >
        <Form.Item
          field="userName"
          rules={[{ required: true, message: t['login.form.userName.errMsg'] }]}
        >
          <Input
            prefix={<IconUser />}
            placeholder={t['login.form.userName.placeholder']}
            onPressEnter={onSubmitClick}
          />
        </Form.Item>
        <Form.Item
          field="password"
          rules={[{ required: true, message: t['login.form.password.errMsg'] }]}
        >
          <Input.Password
            prefix={<IconLock />}
            placeholder={t['login.form.password.placeholder']}
            onPressEnter={onSubmitClick}
          />
        </Form.Item>
        <Space size={16} direction="vertical">
          <div className={styles['login-form-password-actions']}>
            <Checkbox checked={rememberPassword} onChange={setRememberPassword}>
              {t['login.form.rememberPassword']}
            </Checkbox>
          </div>
          <Button type="primary" long onClick={onSubmitClick} loading={loading}>
            {t['login.form.login']}
          </Button>
          {/* <Button
            type="text"
            long
            className={styles['login-form-register-btn']}
          >
            {t['login.form.register']}
          </Button> */}
        </Space>
      </Form>
      {showCaptcha && <GeetestCaptcha handle={handle} />}
    </div>
  )
}
