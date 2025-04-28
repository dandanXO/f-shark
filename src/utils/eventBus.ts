class CustomEventEmitter {
  eventTarget: HTMLDivElement
  constructor() {
    this.eventTarget = document.createElement('div')
  }

  on(eventName, listener) {
    this.eventTarget.addEventListener(eventName, listener)
  }

  emit(eventName, data) {
    const event = new CustomEvent(eventName, { detail: data })
    this.eventTarget.dispatchEvent(event)
  }

  off(eventName, listener) {
    this.eventTarget.removeEventListener(eventName, listener)
  }
}

// Example usage:
export default new CustomEventEmitter()
