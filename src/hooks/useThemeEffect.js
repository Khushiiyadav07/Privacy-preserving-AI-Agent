import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { THEME_STORAGE_KEY, syncSystemTheme } from '@/app/uiSlice'

/**
 * Synchronizes the active Redux theme with the document root class and localStorage,
 * and tracks OS color-scheme changes when no explicit preference has been stored.
 */
export function useThemeEffect() {
  const dispatch = useAppDispatch()
  const theme = useAppSelector((state) => state.ui.theme)
  const hasExplicitTheme = useAppSelector((state) => state.ui.hasExplicitTheme)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')

    if (hasExplicitTheme) {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, theme)
      } catch {
        // Ignore storage write restrictions
      }
    }
  }, [theme, hasExplicitTheme])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

    const handleChange = (event) => {
      dispatch(syncSystemTheme(event.matches ? 'dark' : 'light'))
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [dispatch])
}
