import { createContext } from 'react-activation'
/*
 *从react-activation导入createContext是为了解决keepAlive对context的破坏
 * https://github.com/CJY0208/react-activation/tree/master#breaking-change
 */

export const GlobalContext = createContext<{
  lang?: string
  setLang?: (value: string) => void
  theme?: string
  setTheme?: (value: string) => void
  visitedRoutes?: { title: string; path: string; active: boolean }[]
  setVisitedRoutes?: React.Dispatch<React.SetStateAction<unknown[]>>
  balance?: number
  refreshBalance?: () => void
}>({})
