import React, { useState, useEffect } from 'react'
import { Modal, Button, Input, Grid, Message } from '@arco-design/web-react'
import { getSmsCode } from './api'
import useLocale from '@/utils/useLocale'
import { localCache } from '@fenix/sdk/dist/utils/cache'
import GeetestCaptcha from '@/components/Captcha'

// 定义弹框的属性类型
interface VerificationModalProps {
  visible: boolean
  onClose: () => void
  onConfirm: (code: string) => void
}
const { Row, Col } = Grid
// 公共弹框组件
const VerificationModal: React.FC<VerificationModalProps> = ({
  visible,
  onClose,
  onConfirm,
}) => {
  const t = useLocale()
  const [code, setCode] = useState('')
  const [countdown, setCountdown] = useState(0)
  const [showCaptcha, setShowCaptcha] = useState(false)
  useEffect(() => {
    let timer
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000)
    }
    return () => clearTimeout(timer)
  }, [countdown])

  const handleGetCode = (validate) => {
    setShowCaptcha(true)
  }

  const handleConfirm = () => {
    onConfirm(code)
    setCode('')
    onClose()
  }

  const handle = (captcha) => {
    captcha
      .onReady(function () {
        captcha.showCaptcha()
      })
      .onSuccess(async function () {
        const result = captcha.getValidate()
        const validate = {
          validateType: 'agent_recharge',
          captchaOutput: result.captcha_output,
          genTime: result.gen_time,
          lotNumber: result.lot_number,
          passToken: result.pass_token,
        }
        captcha.reset()
        captcha.destroy()
        setShowCaptcha(false)
        // 发送验证码的逻辑
        await getSmsCode(validate)
        Message.success(t['menu.members.sendTheVerificationCodeSuccessfully'])
        // 设置倒计时时长（假设为60秒）
        setCountdown(60)
      })
      .onClose(function () {
        captcha.reset()
        captcha.destroy()
        setShowCaptcha(false)
      })
  }

  return (
    <>
      <Modal
        style={{ width: 550 }}
        title={t['menu.members.safetyVerification']}
        visible={visible}
        onOk={handleConfirm}
        onCancel={onClose}
        footer={
          <>
            <Button onClick={onClose}>{t['table.cancel']}</Button>
            <Button onClick={handleConfirm} type="primary">
              {t['table.confirm']}
            </Button>
          </>
        }
      >
        <p>{t['menu.members.smsVerificationCodePrompt']}</p>
        <p>{`${localCache.getCache('user')?.telArea} ${
          localCache.getCache('user')?.telephone
        }`}</p>
        <Row>
          <Col span={14}>
            <Input
              placeholder={t['menu.members.pleaseEnterVerificationCode']}
              value={code}
              onChange={(e: any) => setCode(e)}
            />
          </Col>
          <Col span={8}>
            <Button
              type="primary"
              disabled={countdown > 0}
              onClick={handleGetCode}
            >
              {countdown > 0
                ? `${t['menu.members.resend']}(${countdown}s)`
                : t['menu.members.sendTheVerificationCode']}
            </Button>
          </Col>
        </Row>
      </Modal>
      {showCaptcha && <GeetestCaptcha handle={handle} />}
    </>
  )
}

export default VerificationModal
