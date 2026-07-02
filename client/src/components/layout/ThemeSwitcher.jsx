import { useAppTheme } from '../../hooks/useAppTheme.js'

// Two-tone swatches: top = chrome color, bottom = accent
const SWATCHES = {
  dark:  { chrome: '#2E2B25', accent: '#34BFAE', label: 'Dark Warm'  },
  slate: { chrome: '#21262D', accent: '#34BFAE', label: 'Dark Slate' },
  light: { chrome: '#EBE6DC', accent: '#0F8B7E', label: 'Light'      },
}

export default function ThemeSwitcher() {
  const { theme, setTheme } = useAppTheme()

  return (
    <div role="group" aria-label="UI theme" className="flex gap-1.5 items-center">
      {Object.entries(SWATCHES).map(([key, { chrome, accent, label }]) => {
        const active = theme === key
        return (
          <button
            key={key}
            onClick={() => setTheme(key)}
            aria-pressed={active}
            aria-label={label}
            title={label}
            className={`w-6 h-6 rounded-full overflow-hidden border-2 transition-all flex-shrink-0 ${
              active
                ? 'border-flow-400 scale-110 shadow-[0_0_0_1px_rgba(52,191,174,0.4)]'
                : 'border-ink-600 hover:border-ink-400 opacity-70 hover:opacity-100'
            }`}
          >
            <div className="w-full h-1/2" style={{ backgroundColor: chrome }} />
            <div className="w-full h-1/2" style={{ backgroundColor: accent }} />
          </button>
        )
      })}
    </div>
  )
}
