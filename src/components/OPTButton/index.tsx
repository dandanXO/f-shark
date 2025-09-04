import React, { useEffect, useState } from 'react'
import useLocale from '@/utils/useLocale'
import { useRequest } from 'ahooks'
import { getSmsCode, getSmsCodeByTelephone } from '../Recharge/api'
import { Button, Message } from '@arco-design/web-react'

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string
  disabled?: boolean
  onClick?: (validate: any) => void
  isCountdown?: boolean
  countdown?: number
  telephone?: number | string
  telArea?: number | string
  validateType:
    | 'withdraw'
    | 'deleteBankCard'
    | 'withdrawValEnabled'
    | 'bindBankCard'
    | 'bindUSDT'
    | 'deleteUSDT'
    | 'bind_telephone'
}

export interface ICaptchaResult {
  lot_number: string
  captcha_output: string
  pass_token: string
  gen_time: string
}

declare global {
  interface Window {
    initGeetest4: any
  }
}

const OTPButton = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, disabled, validateType, ...props }, ref) => {
    const t = useLocale()
    const [isCountdown, setIsCountdown] = useState(false)
    //剩余秒数
    const [countdown, setCountdown] = useState(60)

    const { run: vaildMutate } = useRequest(
      validateType === 'bind_telephone' ? getSmsCodeByTelephone : getSmsCode,
      {
        manual: true,
        onSuccess: (result) => {
          setIsCountdown(true)
          Message.success({
            content: t['global.captchaCode.sentSuccessfully'],
            duration: 5000,
          })
          if (import.meta.env.VITE_APP_ENV !== 'production') {
            Message.success({
              content: 'OTP: ' + result.data,
              duration: 5000,
            })
          }
        },
        onError: () => {
          setIsCountdown(false)
        },
      }
    )
    useEffect(() => {
      if (isCountdown) {
        const timer = setInterval(() => {
          setCountdown((prev) => {
            if (prev === 1) {
              clearInterval(timer)
              setIsCountdown(false)
              return 60
            }
            return prev - 1
          })
        }, 1000)
        return () => clearInterval(timer)
      }
    }, [isCountdown])
    const handleClick = () => {
      window.initGeetest4(
        {
          captchaId: '85e35043dfd3fbb89478db2a39b1d90f',
          product: 'bind',
          language: 'zho',
        },
        handle
      )
    }

    const handle = (captcha: any) => {
      captcha
        .onReady(function () {
          captcha.showCaptcha()
        })
        .onSuccess(async function () {
          const result = captcha.getValidate()
          const validate = {
            captchaOutput: result.captcha_output,
            genTime: result.gen_time,
            lotNumber: result.lot_number,
            passToken: result.pass_token,
          }
          // 额外参数
          let extreParams = {}
          // 绑定手机号
          if (validateType === 'bind_telephone') {
            extreParams = {
              telephone: props.telephone,
              telArea: props.telArea,
            }
          }
          await vaildMutate
          vaildMutate({
            ...validate,
            validateType,
            ...extreParams,
          })
          captcha.reset()
          captcha.destroy()
        })
        .onClose(function () {
          captcha.reset()
          captcha.destroy()
        })
    }

    return (
      <React.Fragment>
        <script type="text/javascript" src="/gt4.js"></script>
        <Button
          size="small"
          type="primary"
          disabled={disabled || isCountdown}
          ref={ref}
          {...props}
          onClick={handleClick}
        >
          {isCountdown ? `${countdown}s` : t['global.captchaButton.getCode']}
        </Button>
      </React.Fragment>
    )
  }
)
OTPButton.displayName = 'Button'

export default OTPButton
