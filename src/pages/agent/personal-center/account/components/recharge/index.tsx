import React, { memo } from 'react'
import { Modal } from '@arco-design/web-react'

import './style.module.less'

import RechargeForm from './Form'
import RechargeDetail from './Detail'
import { PageType, useOrderPage } from '../../hooks/useOrderPage'
import { ILastDepositOrderRes } from '../../api/types'
import useLocale from '@/utils/useLocale'

export interface ModalProps {
  /* modal是否可见 */
  visible: boolean
  /* confirm加载状态 */
  confirmLoading?: boolean
  /* 取消保存 */
  onCancelModal: () => void
}

const WithdrawModal = memo(
  ({ visible, confirmLoading, onCancelModal }: ModalProps) => {
    const {
      pageType,
      setFormLoading,
      onFormSubmit,
      onBack,
      showLoading,
      data,
    } = useOrderPage('existRecharge', visible)
    const t = useLocale()
    return (
      <div>
        <Modal
          title={t['menu.change.topUp']}
          visible={visible}
          confirmLoading={confirmLoading}
          onCancel={onCancelModal}
          className="recharge-modal"
          alignCenter={false}
          style={{ width: 800 }}
          footer={null}
        >
          {pageType === PageType.FORM && (
            <RechargeForm onFormSubmit={onFormSubmit} />
          )}
          {pageType === PageType.DETAILS && (
            <RechargeDetail
              details={data?.data as ILastDepositOrderRes}
              onBack={onBack}
              key={Math.random()}
            />
          )}
        </Modal>
      </div>
    )
  }
)

export default WithdrawModal
