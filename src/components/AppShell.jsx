'use client'
// Brauzerdə işləyən "qabıq": kontekst (dil, mətnlər, tema), xəta qoruyucusu,
// konfeti və desktop-dakı scroll yolu. İçindəki bölmələr server və ya client komponenti ola bilər.
import { AppProvider } from '@/context/AppContext'
import { useDesktop } from '@/hooks/useDesktop'
import { usePauseOffscreen, usePauseWhileScrolling } from '@/hooks/usePauseOffscreen'
import ErrorBoundary from '@/components/ui/ErrorBoundary'
import Confetti from '@/components/ui/Confetti'
import Trail from '@/components/layout/Trail'

export default function AppShell({ lang, t, children }) {
  const desktop = useDesktop()
  usePauseOffscreen()
  usePauseWhileScrolling()
  return (
    <ErrorBoundary>
      <AppProvider lang={lang} t={t}>
        {desktop && <Trail />}
        {children}
        <Confetti />
      </AppProvider>
    </ErrorBoundary>
  )
}
