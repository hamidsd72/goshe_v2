import React from 'react'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import MessageNotifications from '@/app/MessageNotifications'

test('shows initial unread messages, reopens on a fresh message, and clears at zero', () => {
  let socket
  vi.stubGlobal('WebSocket', class {
    constructor() { socket = this }
    close() {}
  })
  const view = render(<MessageNotifications token="test-token" />)
  const emit = state => act(() => socket.onmessage({ data: JSON.stringify(state) }))
  try {
    emit({ count: 1, latestId: 10 })
    expect(screen.getByRole('link')).toHaveTextContent('تعداد 1 پیام خوانده نشده')
    expect(screen.getByRole('link')).toHaveAttribute('href', '/connection?unread=1')
    fireEvent.click(screen.getByRole('button', { name: 'بستن اعلان' }))
    emit({ type: 'heartbeat' })
    expect(screen.queryByRole('status')).toBeNull()
    emit({ count: 2, latestId: 11 })
    expect(screen.getByRole('link')).toHaveTextContent('تعداد 2 پیام خوانده نشده')
    emit({ count: 0, latestId: null })
    expect(screen.queryByRole('status')).toBeNull()
  } finally {
    view.unmount()
    vi.unstubAllGlobals()
  }
})
