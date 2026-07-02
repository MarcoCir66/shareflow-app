import { useState, useEffect } from 'react'

const THEMES = ['dark', 'slate', 'light']
const STORAGE_KEY = 'sf_ui_theme'
const CLASS_MAP = { dark: '', slate: 'theme-slate', light: 'theme-light' }

function applyTheme(theme) {
  const root = document.documentElement
  root.classList.remove('theme-slate', 'theme-light')
  if (CLASS_MAP[theme]) root.classList.add(CLASS_MAP[theme])
}

export function useAppTheme() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return THEMES.includes(saved) ? saved : 'dark'
  })

  useEffect(() => {
    applyTheme(theme)
    localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  return { theme, setTheme, themes: THEMES }
}
