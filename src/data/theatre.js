// Kukla teatrının tamaşaları. Sıra saytdakı afişa sırasıdır və i18n-dəki `thTales` ilə eynidir.
// Yeni tamaşa əlavə etmək:
//   1) public/videos/ad.mp4 və üz şəkli public/videos/ad.jpg (telefonla şaquli çəkiliş, 20 MB-dan az)
//   2) aşağıya ['ad', focus] yazın (focus: afişa kartında şəklin hansı hissəsi görünsün, 0 = yuxarı, 100 = aşağı)   3) i18n/az.js və ru.js-də `thTales`-ə ['Ad', 'Təsvir'] əlavə edin
const LIST = [['mavi-qus', 22], ['kukla-xanim', 6], ['kuklalarla-gorus', 88]]

// card və blur versiyalarını scripts/images.mjs avtomatik yaradır
export const SHOWS = LIST.map(([slug, focus]) => ({
  slug,
  focus,
  src: `/videos/${slug}.mp4`,
  poster: `/videos/${slug}.jpg`,
  card: `/videos/${slug}-400.webp`,
  blur: `/videos/${slug}-32.webp`,
}))
