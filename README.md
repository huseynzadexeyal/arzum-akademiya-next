# Arzum Akademiya — sayt (Next.js)

Şəhid Vüsal Məmmədov adına Uşaq İnkişaf Akademiyasının saytı.
**Next.js 16 (App Router, statik export) + React 19 + CSS Modules.** Animasiyalar təmiz CSS ilə (əlavə kitabxana yoxdur). AZ (`/`) və RU (`/ru/`) ayrıca səhifələr, avtomatik işıqlı/qaranlıq rejim.

## Başlamaq

```bash
npm install
npm run dev       # yerli server: http://localhost:3000  (rus dili: /ru/)
npm run build     # statik sayt → out/ qovluğu
npm start         # out/ qovluğunu yerli yoxlamaq üçün açır
npm run lint      # kod yoxlaması
npm test          # testlər
```

Node.js 20.9+ lazımdır (tövsiyə: 22 və ya 24 LTS).

## Harada nə var

| Nə dəyişmək istəyirsiniz | Fayl |
|---|---|
| Mətnlər (AZ / RU) | `src/data/i18n/az.js`, `src/data/i18n/ru.js` |
| Telefon, Instagram, xəritə ünvanı | `src/data/contact.js` (sayt və /elaqe/ səhifəsi buradan oxuyur) |
| Kollektiv (ad, vəzifə, şəkil) | `src/data/staff.js`, şəkillər `public/photos/staff/` |
| Bayram şəkilləri və videoları | `public/gallery/<albom>/` |
| Kukla teatrı tamaşaları (videolar `public/videos/`) | `src/data/theatre.js` |
| SEO (başlıq, təsvir, JSON-LD) | `src/lib/seo.js` |
| Saytın ünvanı | `.env.production` → `NEXT_PUBLIC_SITE_URL` |

Ətraflı: `CONTENT-GUIDE.md` (məzmun), `LAUNCH.md` (buraxılış və təhlükəsizlik), `SEO.md`.

## Quruluş

```
src/
  app/
    [[...locale]]/layout.jsx, page.jsx  →  /  (az) və /ru/ (ru) — bir root layout,
                                          dil keçidi səhifəni yenidən yükləmir
    (elaqe)/elaqe/                →  /elaqe/ (QR kodun açdığı əlaqə səhifəsi, JS-siz)
    sitemap.js, robots.js         →  /sitemap.xml, /robots.txt
  components/
    Site.jsx                       bütün səhifə (hər iki dil üçün eyni)
    RootDocument.jsx               <html>, şrift preload, tema skripti
    layout/  sections/  ui/        komponentlər (hər biri öz CSS modulu ilə)
  lib/       site.js (ünvan), seo.js (meta + JSON-LD), gallery.js (qalereya build zamanı oxunur)
  data/      mətnlər və məlumat
  hooks/ utils/ styles/
public/
  fonts/        şriftlər (öz serverimizdən, Google-a sorğu yoxdur)
  gallery/      bayram albomları
  photos/       kollektiv və şəhid şəkilləri

  theme-init.js tema səhifə görünməzdən əvvəl qoyulur
scripts/
  images.mjs    kollektiv və qalereya şəkillərindən yüngül WebP yaradır — dev/build əvvəli avtomatik
  media.mjs     qalereya qaydaları (ölçülər, formatlar)
  prune.mjs     build sonrası: orijinal şəkillər (GPS-li, ağır) sayta çıxmır
  checks.mjs    build əvvəli xəbərdarlıqlar (unudulmuş ünvan, boş qalereya)
  csp.mjs       build sonrası: hər səhifəyə sərt CSP (daxili skriptlərin barmaq izləri)
```

## Necə işləyir (qısa)

- **Statik export:** `npm run build` hər iki dil səhifəsini hazır HTML-ə çevirir. Google məzmunu dərhal görür; server lazım deyil.
- **Server / brauzer:** `page.jsx` serverdə (build zamanı) işləyir: qalereya fayllarını oxuyur, JSON-LD yazır. `Site.jsx` (`'use client'`) brauzerdə "canlanır": animasiyalar, teatr, lightbox, forma.
- **Yalnız brauzerdə bilinən dəyərlər** (ekran ölçüsü, saxlanılmış tema, saat) `useClientValue` (`useSyncExternalStore`) ilə oxunur: server HTML-i ilə uyğunsuzluq (hydration xətası) olmur.
- **Tema:** `public/theme-init.js` `<head>`-də ilk boyadan əvvəl işləyir (yanıb-sönmə yoxdur). Gün batımı hesabı `src/utils/sun.js` ilə eynidir — test bunu yoxlayır.
- **Kukla teatrı** (`Theatre.jsx`): tamaşalar `src/data/theatre.js`-də sadalanır. Video yalnız bölməyə yaxınlaşanda qurulur, ekrandan çıxanda dayanır.

## Yerləşdirmə

Vercel: GitHub repo-nu "Import" edin — `vercel.json` hazırdır (Next.js, `out/`, təhlükəsizlik başlıqları, keş).
Başqa statik hostinq: `npm run build` → `out/` qovluğunu yükləyin (təhlükəsizlik başlıqlarını həmin hostinqdə ayrıca qurun).

## Testlər

`npm test` (Vitest): telefon yoxlaması, AZ/RU mətnlərin uyğunluğu, nağıl məlumatları, tema skriptinin `sun.js` ilə eyniliyi.
`.github/workflows/ci.yml` hər push-da lint + test + build + `npm audit` edir.
