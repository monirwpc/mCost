import { useCallback, useRef, useState } from 'react'
import type { ToastMessage } from '../types'
import { uid } from '../lib/id'

const TOAST_MS = 5000

export function useToast() {
  const [toasts, setToasts] = useState<ToastMessage[]>([])
  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>())

  const dismiss = useCallback((id: string) => {
    const timer = timers.current.get(id)
    if (timer) clearTimeout(timer)
    timers.current.delete(id)
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  const push = useCallback((message: Omit<ToastMessage, 'id'>) => {
    const id = uid()
    setToasts(prev => [...prev.slice(-2), { ...message, id }])
    timers.current.set(id, setTimeout(() => dismiss(id), TOAST_MS))
  }, [dismiss])

  const success = useCallback(
    (text: string, action?: ToastMessage['action']) => push({ kind: 'success', text, action }),
    [push],
  )
  const error = useCallback(
    (text: string) => push({ kind: 'error', text }),
    [push],
  )

  return { toasts, dismiss, push, success, error }
}
