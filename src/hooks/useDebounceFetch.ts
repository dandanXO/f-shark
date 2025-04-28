import { useState, useRef } from 'react'
import debounce from 'lodash/debounce'

export default function useDebounceFetch(fetchFn) {
  const refFetchId = useRef(null)
  const [data, setData] = useState([])
  const [fetching, setFetching] = useState(false)
  const debouceFn = debounce(async (inputValue) => {
    refFetchId.current = Date.now()
    const fetchId = refFetchId.current
    setFetching(true)
    setData([])
    const res = await fetchFn(inputValue)
    if (refFetchId.current === fetchId) {
      setFetching(false)
      setData(res.list)
    }
  }, 500)
  return { debouceFn, data, fetching }
}
