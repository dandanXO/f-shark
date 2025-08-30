import defaultSettings from '../settings.json'
export interface GlobalState {
  settings?: typeof defaultSettings
  userInfo?: {
    userName?: string
    avatar?: string
    job?: string
    organization?: string
    location?: string
    email?: string
    withdrawVal?: number
    permissions: Record<string, string[]>
    createTime?: number
  }
  balance: number
  userLoading?: boolean
}

const initialState: GlobalState = {
  settings: defaultSettings,
  userInfo: {
    permissions: {},
  },

  balance: 0,
}

export default function store(state = initialState, action) {
  switch (action.type) {
    case 'update-settings': {
      const { settings } = action.payload
      return {
        ...state,
        settings,
      }
    }
    case 'update-userInfo': {
      const { userInfo = initialState.userInfo, userLoading } = action.payload
      return {
        ...state,
        userLoading,
        userInfo,
      }
    }
    case 'update-balance': {
      const { balance } = action.payload
      return {
        ...state,
        balance,
      }
    }
    default:
      return state
  }
}
