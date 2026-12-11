'use client'
// Brauzerdə işləyən "qabıq": kontekst (dil, mətnlər, tema), xəta qoruyucusu,
// konfeti və desktop-dakı scroll yolu. İçindəki bölmələr server və ya client komponenti ola bilər.
import { useLayoutEffect } from 'react'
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

  // Dil keçidində root layout yenidən mount olur və React <html> atributlarını təmizləyir.
  // Loading artıq bir dəfə gizlənibsə (public/theme-init.js), işarəni boyanmadan əvvəl geri qoyuruq.
  useLayoutEffect(() => {
    if (window.__arzumLoaded) document.documentElement.setAttribute('data-loaded', '')
  }, [lang])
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
