// Dil-asılı olmayan əlaqə məlumatı. Mətnlər src/data/i18n qovluğundadır.
export const contact = {
  phone: '051 429 65 63',
  wa: '994514296563',
  mapQuery: 'G. Ramazanov küçəsi, Binəqədi, Bakı', // coords boş olanda işlədilir
  // Binanın dəqiq nöqtəsi ('en, uzunluq'): xəritə, Waze, Google Maps və Google üçün məlumat buna baxır.
  // Dəyişmək: Google Maps-da binaya sağ klik → çıxan iki rəqəmi kopyalayın.
  coords: '40.4698260, 49.8297080',
  instagram: 'https://www.instagram.com/sehid_vusal_memmedov_akademiya/',
}

export const place = encodeURIComponent(contact.coords.replace(/\s/g, '') || contact.mapQuery)
export const googleMapsHref = `https://www.google.com/maps/dir/?api=1&destination=${place}`
// Waze quraşdırılıbsa tətbiq, yoxdursa waze.com açılır
export const wazeHref = `https://waze.com/ul?${contact.coords ? `ll=${place}&navigate=yes` : `q=${place}`}`

export const telHref = `tel:+${contact.wa}`
export const waHref = `https://wa.me/${contact.wa}`
