'use client'
import { createContext, useContext, useMemo } from 'react'
import { useTheme } from '@/hooks/useTheme'

const AppContext = createContext(null)

// Client komponentləri üçün ümumi vəziyyət: dil, mətnlər (t) və tema.
// `t` serverdən gəlir (src/i18n/getDictionary.js): brauzerə yalnız açıq olan dilin mətni göndərilir.
export function AppProvider({ lang, t, children }) {
  const { mode, setMode, theme } = useTheme()
  const value = useMemo(() => ({ t, lang, theme, mode, setMode }), [t, lang, theme, mode, setMode])
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useApp = () => useContext(AppContext)
