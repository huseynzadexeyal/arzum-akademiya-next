'use client'
// Kuklaların çəkilişi (Puppets.jsx, ~56 KB) ayrıca JS faylına çıxarılıb və yalnız teatr bölməsinə
// yaxınlaşanda yüklənir: səhifə açılarkən telefon onu yükləmir və işlətmir.
// Səhnənin ölçüsü CSS ilə sabitdir, ona görə kuklalar sonradan gələndə heç nə yerindən tərpənmir.
import dynamic from 'next/dynamic'

const load = () => import('./Puppets')
const lazy = (name) => dynamic(() => load().then((m) => m[name]), { ssr: false, loading: () => null })

export const Puppet = lazy('Puppet')
export const Kid = lazy('Kid')
export const RedHoodScene = lazy('RedHoodScene')
export const CirtdanScene = lazy('CirtdanScene')
export const QogalScene = lazy('QogalScene')
export const TiqScene = lazy('TiqScene')
export const RaceScene = lazy('RaceScene')
export const BallScene = lazy('BallScene')
