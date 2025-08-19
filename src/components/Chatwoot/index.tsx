import { ChatWootBaseUrl, ChatWootWebToken } from '@/utils/constant'
import { Message } from '@arco-design/web-react'
import { cache } from '@fenix/sdk'
// import { localCache } from '@fenix/sdk/dist/utils/cache'
import React from 'react'

declare global {
  interface Window {
    chatwootSettings: {
      hideMessageBubble: boolean
      showPopoutButton: boolean
      launcherTitle: string
      darkMode: string
      position: string
      locale: string
      type: string
    }
    chatwootSDK: {
      run: (options: { websiteToken: string; baseUrl: string }) => void
    }
  }
}

class ChatwootWidget extends React.Component {
  static handleChatwoot = () => {
    const user = cache.localCache.getCache('user')
    if (window && window.$chatwoot) {
      if (user) {
        window.$chatwoot.setUser(`${user.id}`, { name: user.userName })
      }
      window.$chatwoot.toggle('open')
    } else {
      Message.error('Chatwoot is not available')
    }
  }
  componentDidMount() {
    // Add Chatwoot Settings

    window.chatwootSettings = {
      hideMessageBubble: true,
      position: 'right', // This can be left or right
      locale: 'zh_CN', // Language to be set
      type: 'standard', // [standard, expanded_bubble]
      launcherTitle: '赢点', // Add the missing property 'launcherTitle'
      darkMode: 'auto',
      showPopoutButton: false,
    }

    // Paste the script from inbox settings except the <script> tag
    ;(function (d, t) {
      const BASE_URL = cache.localCache.getCache('endpoint')
        ? `https://chat.${cache.localCache.getCache('endpoint')}`
        : ChatWootBaseUrl
      // const BASE_URL = ChatWootBaseUrl
      const g = d.createElement(t) as HTMLScriptElement
      const s = d.getElementsByTagName(t)[0]
      g.src = BASE_URL + '/packs/js/sdk.js'
      if (s) {
        s.parentNode?.insertBefore(g, s)
      }
      g.async = !0
      g.onload = function () {
        window.chatwootSDK.run({
          websiteToken: ChatWootWebToken,
          baseUrl: BASE_URL,
        })
      }
    })(document, 'script')
  }

  render() {
    return null
  }
}

export default ChatwootWidget
