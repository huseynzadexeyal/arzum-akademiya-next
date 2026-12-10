// Bütün səhifə (hər iki dil üçün eyni quruluş). SERVER komponentidir: build zamanı HTML-ə çevrilir.
// Qayda: bölmə interaktiv deyilsə server komponentidir (JS göndərmir) və mətnləri `t` prop-u ilə alır;
// interaktivdirsə faylın əvvəlində 'use client' var və mətnləri useApp() ilə alır.
import { getDictionary } from '@/i18n/getDictionary'
import { getAlbums } from '@/lib/gallery'
import AppShell from '@/components/AppShell'
// server
import SkipLink from '@/components/layout/SkipLink'
import TopStripe from '@/components/layout/TopStripe'
import CallBar from '@/components/layout/CallBar'
import Hero from '@/components/sections/Hero'
import Activities from '@/components/sections/Activities'
import Memorial from '@/components/sections/Memorial'
import Faq from '@/components/sections/Faq'
// client
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import Theatre from '@/components/sections/Theatre'
import Staff from '@/components/sections/Staff'
import Memory from '@/components/sections/Memory'
import Gallery from '@/components/sections/Gallery'
import Enroll from '@/components/sections/Enroll'
import Find from '@/components/sections/Find'

export default function Site({ lang }) {
  const t = getDictionary(lang)
  return (
    <AppShell lang={lang} t={t}>
      <SkipLink t={t} />
      <TopStripe />
      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero t={t} />
        <Activities t={t} />
        <Theatre />
        <Staff />
        <Memorial t={t} />
        <Memory />
        <Gallery albums={getAlbums()} />
        <Faq t={t} />
        <Enroll />
        <Find />
      </main>
      <Footer />
      <CallBar t={t} />
    </AppShell>
  )
}
