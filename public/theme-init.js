/* Tema (gecə/gündüz) səhifə görünməzdən ƏVVƏL qoyulur ki, ekran bir anlıq yanlış rəngdə yanıb-sönməsin.
   <head>-də adi skript kimi yüklənir (CSP: yalnız öz domenimiz). React sonra eyni məntiqlə davam edir.
   Gün batımı hesabı src/utils/sun.js ilə eynidir (test: src/utils/themeInit.test.js). */
(function () {
  var RAD = Math.PI / 180, DAY = 86400000, J1970 = 2440588, J2000 = 2451545, J0 = 0.0009, OBLIQ = RAD * 23.4397
  function times(date, lat, lon) {
    var lw = RAD * -lon, phi = RAD * lat
    var d = date.getTime() / DAY - 0.5 + J1970 - J2000
    var n = Math.round(d - J0 - lw / (2 * Math.PI))
    var ds = J0 + lw / (2 * Math.PI) + n
    var M = RAD * (357.5291 + 0.98560028 * ds)
    var C = RAD * (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M))
    var L = M + C + RAD * 102.9372 + Math.PI
    var dec = Math.asin(Math.sin(L) * Math.sin(OBLIQ))
    var noon = J2000 + ds + 0.0053 * Math.sin(M) - 0.0069 * Math.sin(2 * L)
    var cosH = (Math.sin(-0.833 * RAD) - Math.sin(phi) * Math.sin(dec)) / (Math.cos(phi) * Math.cos(dec))
    if (cosH >= 1) return null
    if (cosH <= -1) return [-Infinity, Infinity]
    var w = Math.acos(cosH)
    var set = J2000 + J0 + (w + lw) / (2 * Math.PI) + n + 0.0053 * Math.sin(M) - 0.0069 * Math.sin(2 * L)
    var j = function (x) { return (x + 0.5 - J1970) * DAY }
    return [j(noon - (set - noon)), j(set)]
  }
  function isNight(now) {
    var t0 = now.getTime()
    for (var k = -1; k <= 1; k++) {
      var t = times(new Date(t0 + k * DAY), 40.41, 49.87) // Bakı
      if (t && t0 >= t[0] && t0 < t[1]) return false
    }
    return true
  }
  window.__arzumIsNight = isNight
  var mode = 'auto'
  try { mode = localStorage.getItem('themeMode') || 'auto' } catch (e) { /* məxfi rejim */ }
  var theme = mode === 'light' || mode === 'dark' ? mode : (isNight(new Date()) ? 'dark' : 'light')
  document.documentElement.setAttribute('data-theme', theme)

  // Loading ekranı: şriftlər hazır olan kimi (ən çox 2.5 san gözləyərək) yumşaq gizlənir.
  // Hələ görünməyibsə (sürətli yükləmə) dərhal gizlənir — istifadəçi onu heç görmür.
  document.addEventListener('DOMContentLoaded', function () {
    var splash = document.getElementById('splash')
    if (!splash) return
    var done = false
    var hide = function () {
      if (done) return
      done = true
      var o = +getComputedStyle(splash).opacity
      if (o < 0.05 || !splash.animate) { splash.className += ' is-done'; return }
      splash.style.animation = 'none'
      splash.style.visibility = 'visible'
      var a = splash.animate([{ opacity: o }, { opacity: 0 }], { duration: 350, easing: 'ease' })
      a.onfinish = function () { splash.className += ' is-done' }
    }
    setTimeout(hide, 2500)
    try { document.fonts.ready.then(hide, hide) } catch (e) { hide() }
  })

  // Dil dəyişəndə (AZ ⇄ RU) olduğun yer saxlanılır: səhifə yuxarıdan aşağı sürüşmədən
  // birbaşa həmin bölmədə açılır, giriş animasiyası təkrar oynamır. Nav.jsx yazır, burada oxunur.
  try {
    var raw = sessionStorage.getItem('arzumSpot')
    if (raw) {
      sessionStorage.removeItem('arzumSpot')
      var spot = JSON.parse(raw)
      if (spot && typeof spot.id === 'string' && Date.now() - spot.t < 15000) {
        var root = document.documentElement
        root.classList.add('lang-switch')
        root.style.scrollBehavior = 'auto'
        // Şəkillər/bölmələr yükləndikcə səhifə hündürlüyü dəyişir, ona görə 1.5 san ərzində
        // bölməni yerində saxlayırıq. İstifadəçi özü sürüşdürən kimi dayanırıq.
        var stop = false, until = 0
        var halt = function () { stop = true }
        var align = function () {
          var el = document.getElementById(spot.id)
          if (stop || !el) return
          var d = el.getBoundingClientRect().top - (+spot.top || 0)
          if (Math.abs(d) > 1) window.scrollTo(0, window.pageYOffset + d)
          if (Date.now() < until) requestAnimationFrame(align)
          else root.style.scrollBehavior = ''
        }
        ;['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (ev) {
          window.addEventListener(ev, halt, { passive: true, once: true })
        })
        document.addEventListener('DOMContentLoaded', function () { until = Date.now() + 1500; align() })
      }
    }
  } catch (e) { /* sessionStorage yoxdursa sadəcə yuxarıdan açılır */ }
})()
