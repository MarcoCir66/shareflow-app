import { useAppTheme } from '../../hooks/useAppTheme.js'

const SWATCHES = {
  dark:  { bg: '#15140F', ring: '#34BFAE', label: 'Dark Warm'  },
  slate: { bg: '#0D1117', ring: '#34BFAE', label: 'Dark Slate' },
  light: { bg: '#F6F3EC', ring: '#0F8B7E', label: 'Light'      },
}

export default function ThemeSwitcher() {
  const { theme, setTheme } = useAppTheme()

  return (
    <div role="group" aria-label="UI theme" className="flex gap-1 items-center">
      {Object.entries(SWATCHES).map(([key, { bg, ring, label }]) => (
        <button
          key={key}
          onClick={() => setTheme(key)}
          aria-pressed={theme === key}
          aria-label={label}
          title={label}
          style={{ backgroundColor: bg, outlineColor: ring }}
          className={`w-4 h-4 rounded-full transition-all ${
            theme === key ? 'outline outline-2 outline-offset-1 scale-110' : 'opacity-50 hover:opacity-100'
          }`}
        />
      ))}
    </div>
  )
}
