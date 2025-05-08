import React from 'react'
import '../../../public/gt4.js'

export function GeetestCaptcha({ handle }: { handle: () => void }) {
  window.initGeetest4(
    {
      captchaId: '85e35043dfd3fbb89478db2a39b1d90f',
      language: 'eng',
      product: 'bind',
      protocol: 'https://',
    },
    handle
  )
  return <div id="captcha" className="captcha"></div>
}
export default GeetestCaptcha
