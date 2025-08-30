import React, { memo } from 'react'
import { Modal } from '@arco-design/web-react'

import './style.module.less'

import WithdrawForm from './Form'
import { PageType, useOrderPage } from '../../hooks/useOrderPage'
import WithdrawDetail from './Details'
import { ILastWithdrawOrderRes } from '../../api/types'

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
    } = useOrderPage('existWithdraw', visible)
    return (
      <div>
        <Modal
          visible={visible}
          confirmLoading={confirmLoading}
          onCancel={onCancelModal}
          className="recharge-modal"
          alignCenter={false}
          style={{ width: 600 }}
          footer={null}
        >
          {pageType === PageType.FORM && (
            <WithdrawForm
              onSubmit={onFormSubmit}
              onLoadingChange={setFormLoading}
            />
          )}
          {pageType === PageType.DETAILS && (
            <WithdrawDetail
              details={data?.data as ILastWithdrawOrderRes}
              onBack={onBack}
            />
          )}
        </Modal>
      </div>
    )
  }
)

export default WithdrawModal
