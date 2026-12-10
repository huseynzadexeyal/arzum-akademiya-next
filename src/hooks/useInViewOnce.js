import { useEffect, useRef, useState } from 'react'

// Element ilk dəfə ekranda göründükdə (threshold qədər) callback-i bir dəfə çağırır.
export function useInViewOnce(ref, onEnter, threshold = 0.5) {
  const cb = useRef(onEnter)
  useEffect(() => { cb.current = onEnter }) // ən son callback həmişə saxlanır (renderdə yox, effektdə)

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return undefined
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { io.disconnect(); cb.current() }
    }, { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, threshold])
}

// Element ekrana `margin` qədər yaxınlaşanda true qaytarır (bir dəfə). Ağır məzmunu gec qurmaq üçün.
export function useNearView(ref, margin = '600px') {
  const [near, setNear] = useState(() => typeof window !== 'undefined' && !('IntersectionObserver' in window))
  useEffect(() => {
    const el = ref.current
    if (near || !el) return undefined
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { io.disconnect(); setNear(true) }
    }, { rootMargin: margin })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, margin, near])
  return near
}
