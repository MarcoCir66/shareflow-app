import { useState, useEffect } from 'react'

const STORAGE_KEY = 'sf_ui_theme'

// CSS override injected at runtime — bypasses Tailwind/PostCSS build-time resolution.
// bg-paper (canvas area) is intentionally NOT overridden: it stays as the
// original cream (#FBF9F4) in all themes so the page preview keeps its neutral look.
const THEME_CSS = {
  dark: '',

  slate: [
    // Backgrounds (chrome only, not bg-paper)
    '.bg-ink-950{background-color:#0D1117!important}',
    '.bg-ink-900{background-color:#161B22!important}',
    '.bg-ink-800{background-color:#21262D!important}',
    '.bg-ink-700{background-color:#30363D!important}',
    '.bg-ink-600{background-color:#444C56!important}',
    // Borders
    '.border-ink-800{border-color:#21262D!important}',
    '.border-ink-700{border-color:#30363D!important}',
    '.border-ink-700\\/50{border-color:rgba(48,54,61,.5)!important}',
    '.border-ink-600{border-color:#444C56!important}',
    '.border-ink-400{border-color:#363D45!important}',
    '.border-ink-300{border-color:#48535F!important}',
    '.border-ink-200{border-color:#C9D1D9!important}',
    '.border-ink-100{border-color:#DCE3EA!important}',
    // Text
    '.text-ink-500{color:#647078!important}',
    '.text-ink-400{color:#8B949E!important}',
    '.text-ink-300{color:#B0BAC4!important}',
    '.text-ink-200{color:#C9D1D9!important}',
  ].join(''),

  light: [
    // Backgrounds
    '.bg-ink-950{background-color:#F0EDE6!important}',
    '.bg-ink-900{background-color:#E8E3DA!important}',
    '.bg-ink-800{background-color:#D8D1C6!important}',
    '.bg-ink-700{background-color:#BCB5A8!important}',
    '.bg-ink-600{background-color:#A09990!important}',
    '.bg-ink-400{background-color:#E8E3DA!important}',
    '.bg-ink-200{background-color:#EDE8E0!important}',
    '.bg-ink-50{background-color:#2E2B25!important}',
    '.bg-paper{background-color:#FAFAFA!important}',
    // Borders
    '.border-ink-800{border-color:#D8D1C6!important}',
    '.border-ink-700{border-color:#BCB5A8!important}',
    '.border-ink-700\\/50{border-color:rgba(188,181,168,.5)!important}',
    '.border-ink-600{border-color:#A09990!important}',
    '.border-ink-400{border-color:#BCB5A8!important}',
    '.border-ink-300{border-color:#D8D1C6!important}',
    '.border-ink-200{border-color:#E8E3DA!important}',
    '.border-ink-100{border-color:#F0EDE6!important}',
    // Text
    '.text-white{color:#1A1810!important}',
    '.text-ink-400{color:#5A554B!important}',
    '.text-ink-300{color:#423E37!important}',
    '.text-ink-200{color:#2E2B25!important}',
    '.text-ink-500{color:#6E685D!important}',
    '.text-ink-600{color:#5A554B!important}',
    '.text-ink-700{color:#423E37!important}',
    '.text-ink-800{color:#2E2B25!important}',
    '.text-ink-900{color:#211F1A!important}',
    '.text-ink-950{color:#15140F!important}',
  ].join(''),
}

export function applyTheme(themeName) {
  let el = document.getElementById('sf-theme')
  if (!el) {
    el = document.createElement('style')
    el.id = 'sf-theme'
    document.head.appendChild(el)
  }
  el.textContent = THEME_CSS[themeName] ?? ''
  localStorage.setItem(STORAGE_KEY, themeName)
}

export function useAppTheme() {
  const [theme, setThemeState] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved in THEME_CSS ? saved : 'dark'
  })

  useEffect(() => { applyTheme(theme) }, [theme])

  return { theme, setTheme: setThemeState, themes: Object.keys(THEME_CSS) }
}
