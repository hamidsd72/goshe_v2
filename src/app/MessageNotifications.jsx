import { useEffect, useState } from 'react'

export default function MessageNotifications({ token }) {
  const [count, setCount] = useState(0)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    setCount(0)
    setDismissed(false)
    if (!token || typeof WebSocket === 'undefined') return
    let socket, retry, latestId, stopped = false
    let delay = 1000
    const url = new URL('/api-backend/ws/notifications/', window.location.origin)
    url.protocol = url.protocol === 'https:' ? 'wss:' : 'ws:'

    function connect() {
      socket = new WebSocket(url)
      socket.onopen = () => { if (!stopped) socket.send(token) }
      socket.onmessage = event => {
        if (stopped) return
        let state
        try { state = JSON.parse(event.data) } catch { return }
        if (!Number.isInteger(state?.count)) return
        const incoming = state.latestId ?? 0
        delay = 1000
        setCount(state.count)
        if (latestId === undefined || incoming > latestId || state.count === 0) setDismissed(false)
        latestId = Math.max(latestId ?? 0, incoming)
      }
      socket.onclose = event => {
        if (stopped || [4401, 4403].includes(event.code)) return
        retry = setTimeout(connect, delay)
        delay = Math.min(delay * 2, 30000)
      }
    }

    connect()
    return () => {
      stopped = true
      clearTimeout(retry)
      socket?.close()
    }
  }, [token])

  return count > 0 && !dismissed ? (
    <div className="mt-lg-5 mb-0 alert alert-info d-flex align-items-center justify-content-between" role="status">
      <a href="/connection?unread=1">تعداد {count} پیام خوانده نشده دارید. مشاهدهٔ گفت‌وگوها</a>
      <button type="button" className="btn-close" aria-label="بستن اعلان" onClick={() => setDismissed(true)} />
    </div>
  ) : null
}
