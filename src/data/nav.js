// Bölmə id-ləri bir yerdə saxlanır: id dəyişəndə menyu, linklər və bölmələr birlikdə uyğunlaşır.
export const SECTION = {
  top: 'top',
  activities: 'fealiyyet',
  theatre: 'teatr',
  staff: 'kollektiv',
  hero: 'qehreman',
  memory: 'yaddas',
  gallery: 'qalereya',
  faq: 'suallar',
  enroll: 'qeydiyyat',
  find: 'xerite',
}

// Menyu: [bölmə id-si, i18n-dəki `nav` açarı]. Sıra səhifədəki bölmə sırası ilə eyni olmalıdır.
export const NAV_LINKS = [
  [SECTION.activities, 'act'],
  [SECTION.theatre, 'thr'],
  [SECTION.staff, 'staff'],
  [SECTION.memory, 'mem'],
  [SECTION.gallery, 'gal'],
  [SECTION.faq, 'faq'],
  [SECTION.enroll, 'enr'],
]

// Menyuda ayrıca linki olmayan bölmələr: scroll zamanı hansı menyu düyməsi aktiv görünsün
// (Şəhid haqqında bölmə "Yaddaş" mövzusunun başlanğıcıdır).
export const SPY_ALIAS = { [SECTION.hero]: SECTION.memory }

export const LANGS = ['az', 'ru']
