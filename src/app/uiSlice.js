import { createSlice } from '@reduxjs/toolkit'

const THEME_STORAGE_KEY = 'ppaba-theme'

function getInitialTheme() {
  if (typeof window === 'undefined') {
    return 'dark'
  }
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (saved === 'light' || saved === 'dark') {
      return saved
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  } catch {
    return 'light'
  }
}

function getHasExplicitPreference() {
  if (typeof window === 'undefined') {
    return false
  }
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
    return saved === 'light' || saved === 'dark'
  } catch {
    return false
  }
}

const initialState = {
  mobileMenuOpen: false,
  activePreviewStage: 'Observe',
  theme: getInitialTheme(),
  hasExplicitTheme: getHasExplicitPreference(),
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setMobileMenuOpen(state, action) {
      state.mobileMenuOpen = action.payload
    },
    toggleMobileMenu(state) {
      state.mobileMenuOpen = !state.mobileMenuOpen
    },
    setActivePreviewStage(state, action) {
      state.activePreviewStage = action.payload
    },
    setTheme(state, action) {
      state.theme = action.payload
      state.hasExplicitTheme = true
    },
    syncSystemTheme(state, action) {
      if (!state.hasExplicitTheme) {
        state.theme = action.payload
      }
    },
  },
})

export const {
  setMobileMenuOpen,
  toggleMobileMenu,
  setActivePreviewStage,
  setTheme,
  syncSystemTheme,
} = uiSlice.actions

export { THEME_STORAGE_KEY }
export default uiSlice.reducer
