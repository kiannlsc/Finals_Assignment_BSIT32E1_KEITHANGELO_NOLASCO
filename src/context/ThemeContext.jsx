import { useEffect, useMemo, useState } from 'react'
import ThemeContext from './theme-context'

const STORAGE_KEY = 'personal-website-theme'
const DEFAULT_THEME = 'midnight'

const themes = [
  { id: 'midnight', label: 'Midnight' },
  { id: 'emerald', label: 'Emerald' },
  { id: 'solarized', label: 'Solarized' },
]

const isTheme = (value) => themes.some((theme) => theme.id === value)

const resolveInitialTheme = () => {
  if (typeof window === 'undefined') {
    return DEFAULT_THEME
  }

  const storedTheme = window.localStorage.getItem(STORAGE_KEY)
  return isTheme(storedTheme) ? storedTheme : DEFAULT_THEME
}

function ThemeProvider({ children }) {
  const [activeTheme, setActiveTheme] = useState(resolveInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', activeTheme)
    window.localStorage.setItem(STORAGE_KEY, activeTheme)
  }, [activeTheme])

  const contextValue = useMemo(
    () => ({
      activeTheme,
      setActiveTheme,
      themes,
    }),
    [activeTheme],
  )

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  )
}
export { ThemeProvider }
