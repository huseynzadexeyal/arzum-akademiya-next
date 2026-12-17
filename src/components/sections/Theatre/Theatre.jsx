'use client'
import { useEffect, useRef, useState } from 'react'
import { useApp } from '@/context/AppContext'
import Section, { SectionTitle } from '@/components/ui/Section'
import { fireConfetti } from '@/components/ui/Confetti'
import { SHOWS } from '@/data/theatre'
import { SECTION } from '@/data/nav'
import { useInViewOnce, useNearView } from '@/hooks/useInViewOnce'
import Audience from './Audience'
import styles from './Theatre.module.css'

const CURTAIN_MS = 700 // pərdənin bağlanma müddəti (Theatre.module.css-dəki transition ilə uyğundur)

// Kukla teatrı: geniş səhnə, ortada akademiyada çəkilmiş tamaşanın videosu, altda afişa.
// Səhnə ekrana çıxanda pərdə açılır və video SƏSSİZ başlayır; istifadəçi özü seçəndə səslə oynayır.
export default function Theatre() {
  const { t } = useApp()
  const [sel, setSel] = useState(0)        // afişada seçilmiş tamaşa
  const [show, setShow] = useState(0)      // səhnədəki tamaşa (pərdə bağlananda dəyişir)
  const [open, setOpen] = useState(false)
  const [run, setRun] = useState(0)        // "yenidən göstər" üçün sayğac
  const [ended, setEnded] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const stageRef = useRef(null)
  const videoRef = useRef(null)
  const barRef = useRef(null)
  const timer = useRef(0)
  const wantSound = useRef(false) // istifadəçi özü başladıbsa səs açıq olur
  const { src, poster, blur } = SHOWS[show]

  useInViewOnce(stageRef, () => { timer.current = setTimeout(() => setOpen(true), 400) }, 0.35)
  const near = useNearView(stageRef, '600px') // video və tamaşaçılar yalnız yaxınlaşanda qurulur
  useEffect(() => () => clearTimeout(timer.current), [])

  // Pərdə açılanda video başdan başlayır, bağlananda dayanır
  useEffect(() => {
    const v = videoRef.current
    if (!v || !open) return undefined
    v.currentTime = 0
    v.muted = !wantSound.current
    // Hərəkəti azaltmış istifadəçidə video özü başlamır (oynat düyməsi var)
    if (!wantSound.current && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    // Brauzer səsli oynatmanı bloklasa, səssiz başlayır. Pərdə tez bağlananda gələn AbortError sayılmır.
    v.play().catch((err) => { if (err.name === 'NotAllowedError') { v.muted = true; v.play().catch(() => {}) } })
    return () => v.pause()
  }, [open, show, run, near])

  // Səhnə ekrandan çıxanda video dayanır (səs arxadan gəlməsin), qayıdanda davam edir
  useEffect(() => {
    const el = stageRef.current
    if (!near || !el || !('IntersectionObserver' in window)) return undefined
    let paused = false
    const io = new IntersectionObserver(([e]) => {
      const v = videoRef.current
      if (!v) return
      if (!e.isIntersecting && !v.paused) { paused = true; v.pause() }
      else if (e.isIntersecting && paused) { paused = false; v.play().catch(() => {}) }
    }, { threshold: 0.1 })
    io.observe(el)
    return () => io.disconnect()
  }, [near])

  const restart = () => { wantSound.current = true; setEnded(false); setOpen(true); setRun((n) => n + 1) }

  const pick = (i) => (e) => {
    fireConfetti(e)
    clearTimeout(timer.current)
    if (i === show) { setSel(i); restart(); return }
    wantSound.current = true
    setSel(i)
    setEnded(false)
    setOpen(false)
    // pərdə bağlanır, tamaşa dəyişir, pərdə yenidən açılır
    timer.current = setTimeout(() => {
      setShow(i)
      timer.current = setTimeout(() => setOpen(true), 150)
    }, open ? CURTAIN_MS : 0)
    stageRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }

  const toggleCurtain = (e) => {
    clearTimeout(timer.current)
    if (ended) { restart(); return }
    if (!open) { fireConfetti(e); wantSound.current = true }
    setOpen(!open)
  }

  const togglePlay = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }
  const toggleSound = () => { const v = videoRef.current; if (v) v.muted = !v.muted }

  // Zolaq hər kadrda React-i render etmir: dəyər birbaşa elementə yazılır
  const onTime = (e) => {
    const { currentTime, duration } = e.currentTarget
    if (!barRef.current || !duration) return
    barRef.current.value = String((currentTime / duration) * 100)
    barRef.current.style.setProperty('--p', `${(currentTime / duration) * 100}%`)
  }
  const seek = (e) => {
    const v = videoRef.current
    if (v?.duration) v.currentTime = (Number(e.currentTarget.value) / 100) * v.duration
  }

  const onEnded = () => {
    setEnded(true)
    if (stageRef.current) fireConfetti({ currentTarget: stageRef.current, clientX: 0, clientY: 0 })
  }

  const [title, text] = t.thTales[sel]

  return (
    <Section id={SECTION.theatre} tone="theatre">
      <SectionTitle>{t.thH}</SectionTitle>
      <p className={styles.lead}>{t.thLead}</p>

      <div ref={stageRef} className={styles.stage} data-open={open}>
        <div className={styles.scene}>
          {/* Arxa fon: üz şəklinin 32px-lik versiyası böyüdülür və özü bulanıq görünür (CSS blur() yoxdur) */}
          {near && <img className={styles.backdrop} src={blur} alt="" width="32" height="57" />}

          <div className={styles.screen}>
            {near && (
              <video
                key={src}
                ref={videoRef}
                className={styles.video}
                src={src}
                poster={poster}
                aria-label={t.thTales[show][0]}
                muted
                playsInline
                preload="metadata"
                onClick={togglePlay}
                onEnded={onEnded}
                onPlay={() => { setPlaying(true); setEnded(false) }}
                onPause={() => setPlaying(false)}
                onTimeUpdate={onTime}
                onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
              />
            )}
            {muted && playing && (
              <button type="button" className={styles.unmute} onClick={toggleSound}><span aria-hidden="true">🔊</span> {t.vSound}</button>
            )}
            <div className={styles.controls}>
              <button type="button" aria-label={playing ? t.vPause : t.vPlay} onClick={togglePlay}>{playing ? '⏸' : '▶'}</button>
              <input ref={barRef} type="range" min="0" max="100" step="0.5" defaultValue="0" aria-label={t.vSeek} onInput={seek} />
              <button type="button" aria-label={muted ? t.vSound : t.vMute} onClick={toggleSound}>{muted ? '🔇' : '🔊'}</button>
            </div>
          </div>

          <div className={`${styles.curtain} ${styles.l}`} aria-hidden="true" />
          <div className={`${styles.curtain} ${styles.r}`} aria-hidden="true" />
          <div className={styles.valance} aria-hidden="true" />
          {ended && <p className={styles.bravo} role="status">{t.thApplause}</p>}
        </div>
        <div className={styles.pit}>{near && <Audience cheer={ended} />}</div>
      </div>

      <div className={styles.story} aria-live="polite">
        <div>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
        <button type="button" className={styles.toggle} onClick={toggleCurtain}>{ended ? t.thReplay : open ? t.thClose : t.thOpen}</button>
      </div>

      {/* Afişa: hansı tamaşaya baxmaq istədiyini seç */}
      <div className={styles.bill} role="group" aria-label={t.thPick}>
        {SHOWS.map((s, i) => (
          <button key={s.slug} type="button" className={styles.card} aria-pressed={sel === i} onClick={pick(i)}>
            <img src={s.card} alt="" width="400" height="300" loading="lazy" decoding="async" style={{ objectPosition: `50% ${s.focus}%` }} />
            <span className={styles.play} aria-hidden="true">▶</span>
            <b>{t.thTales[i][0]}</b>
          </button>
        ))}
      </div>
    </Section>
  )
}
