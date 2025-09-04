import { useRequest } from 'ahooks'
import { useEffect, useMemo, useRef, useState } from 'react'
import { getLastDepositOrder, getLastWithdrawOrder } from '../api'
import { getBalance } from '@/service/common'

export enum PageType {
  EMPTY = 0,
  FORM = 1,
  DETAILS = 2,
}

export function useOrderPage(existOrderKey: string, ready: boolean) {
  const [pageType, setPageType] = useState(PageType.EMPTY)

  const { data, loading, refresh } = useRequest(
    async () => {
      return existOrderKey === 'existRecharge'
        ? await getLastDepositOrder()
        : await getLastWithdrawOrder()
    },
    { ready }
  )

  const { refresh: refetchUserBalance } = useRequest(getBalance, { ready })

  //  是否存在订单
  useEffect(() => {
    if (data && data.data) {
      setPageType(data.data[existOrderKey] ? PageType.DETAILS : PageType.FORM)
      if (data.data[existOrderKey]) {
        setFormLoading(false)
      }
    }
  }, [data, existOrderKey])

  const [formLoading, setFormLoading] = useState(false)
  const [reFetching, setReFetching] = useState(false)
  const showLoading = useMemo(() => {
    return loading || reFetching || formLoading
  }, [formLoading, loading, reFetching])

  // 重新获取用户余额相关
  const [shouldFetchBalance, setShouldFetchBalance] = useState(false)
  useEffect(() => {
    if (shouldFetchBalance) {
      refetchUserBalance()
      setShouldFetchBalance(false)
    }
  }, [shouldFetchBalance, refetchUserBalance])

  // 轮询获获取订单状态
  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const clearTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }
  useEffect(() => {
    if (pageType === PageType.DETAILS) {
      timerRef.current = setInterval(async () => {
        try {
          await refresh()
          if (!data?.data[existOrderKey]) {
            setShouldFetchBalance(true)
          }
        } catch (e) {}
      }, 10000)
    } else {
      clearTimer()
    }
    return clearTimer
  }, [data?.data, existOrderKey, pageType, refresh])

  const onFormSubmit = async () => {
    setReFetching(true)
    try {
      await refresh()
      setPageType(PageType.DETAILS)
    } catch (e) {
    } finally {
      setReFetching(false)
    }
  }

  const onBack = () => {
    setPageType(PageType.FORM)
  }

  return {
    pageType,
    setFormLoading,
    onFormSubmit,
    onBack,
    showLoading,
    data,
  }
}
