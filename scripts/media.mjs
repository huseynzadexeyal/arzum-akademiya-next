// Qalereya fayllarının ortaq qaydaları (scripts/images.mjs, scripts/prune.mjs, scripts/checks.mjs və src/lib/gallery.js işlədir).
export const GALLERY = 'public/gallery'
export const OPT_DIR = '_opt' // avtomatik yaranan WebP-lər: public/gallery/_opt/<albom>/
export const OPT = `${GALLERY}/${OPT_DIR}`

export const THUMB = 480   // albom qapağı və kiçik şəkillər
export const LARGE = 1600  // tam ekran baxış
export const SIZES = [THUMB, LARGE]

export const PHOTO = /\.(jpe?g|png|webp|avif|gif)$/i
export const VIDEO = /\.(mp4|webm|mov|m4v)$/i
export const OPTIMIZABLE = /\.(jpe?g|png|webp|avif)$/i // .gif olduğu kimi qalır (animasiya itməsin)
export const POSTER = /\.poster\.(jpe?g|png|webp|avif)$/i // 3.mp4 videosunun üz şəkli: 3.poster.jpg

export const MAX_VIDEO_MB = 20

// Uzantı adda saxlanılır: 1.jpg və 1.png eyni albomda toqquşmasın
export const optPath = (album, file, size) => `${album}/${file}-${size}.webp`
