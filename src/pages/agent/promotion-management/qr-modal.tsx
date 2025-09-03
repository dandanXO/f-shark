import React, { useRef } from 'react'
import { Button, Modal } from '@arco-design/web-react'
import { QRCodeCanvas } from 'qrcode.react'
import styles from './styles/qr-modal.module.less'
import useLocale from '@/utils/useLocale'

type Props = {
  visiable: boolean
  link: string
  isCheck: boolean
  setVisible: React.Dispatch<React.SetStateAction<boolean>>
}

function QRModal({ visiable, link, setVisible, isCheck }: Props) {
  const t = useLocale()
  const handleCancel = () => {
    setVisible(false)
  }
  const qrRef = useRef(null)
  const downloadQRCode = () => {
    //igored
    if (qrRef.current) {
      const canvas = qrRef.current.querySelector('canvas')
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
    <Modal
      title={t['menu.members.generateATwoDimensionalCode']}
      visible={visiable}
      onCancel={handleCancel}
      footer={null}
    >
      <div className={styles.qrmodal}>
        <div ref={qrRef}>
          <QRCodeCanvas value={link} />
        </div>
        {!isCheck && (
          <Button style={{ marginTop: 24 }} onClick={downloadQRCode}>
            {t['menu.members.downloadQrCode']}
          </Button>
        )}
      </div>
    </Modal>
  )
}

export default QRModal
