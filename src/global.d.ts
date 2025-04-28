declare interface Window {
  nef: {
    getToken: () => Promise<{
      code: number
      token: string
    }>
  }
  VITE_BASE_API: string
  VITE_AWS_BASE_URL: string
  $chatwoot: {
    toggle: (arg: string) => void
    setUser: (id: string, obj: { name: string }) => void
  }
}
window.nef = window.nef || {}
