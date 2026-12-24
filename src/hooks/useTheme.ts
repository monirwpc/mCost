import { useCallback, useEffect, useState } from 'react'
import type { ThemeMode } from '../types'

const KEY = 'mcost.theme'

function storedTheme(): ThemeMode {
  try {
    const t = localStorage.getItem(KEY) as ThemeMode | null
    return t === 'light' || t === 'dark' || t === 'system' ? t : 'system'
  } catch {
    return 'system'
  }
}

export function useTheme() {
  const [mode, setMode] = useState<ThemeMode>(storedTheme)
  const [resolved, setResolved] = useState<'light' | 'dark'>(() => {
    if (storedTheme() === 'dark') return 'dark'
    if (storedTheme() === 'light') return 'light'
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    const mql = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const m = storedTheme()
      const r = m === 'system' ? (mql.matches ? 'dark' : 'light') : m
      setResolved(r)
      document.documentElement.dataset.theme = r
    }
    apply()
    mql.addEventListener('change', apply)
    return () => mql.removeEventListener('change', apply)
  }, [])

  const setTheme = useCallback((m: ThemeMode) => {
    try {
      localStorage.setItem(KEY, m)
    } catch {
      // ignore
    }
    setMode(m)
    const r = m === 'system'
      ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      : m
    setResolved(r)
    document.documentElement.dataset.theme = r
  }, [])

  return { mode, resolved, setTheme }
}
