import React from 'react'
import '../../../public/gt4.js'

export function GeetestCaptcha({ handle }: { handle: () => void }) {
  window.initGeetest4(
    {
      captchaId: '1547e3c4a296fcef603858116b2bba3f',
      language: 'eng',
      product: 'bind',
      protocol: 'https://',
    },
    handle
  )
  return <div id="captcha" className="captcha"></div>
}
export default GeetestCaptcha
