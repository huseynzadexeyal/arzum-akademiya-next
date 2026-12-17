// Dil-asılı olmayan əlaqə məlumatı. Mətnlər src/data/i18n qovluğundadır.
export const contact = {
  phone: '051 429 65 63',
  wa: '994514296563',
  mapQuery: 'G. Ramazanov küçəsi, Binəqədi, Bakı', // TODO: dəqiq ünvanla əvəz edin, sonra bu şərhi silin
  // Dəqiq nöqtə (istəyə bağlı): Google Maps-da binaya sağ klik → rəqəmləri kopyalayın, məs. '40.4512, 49.8123'.
  // Yazılsa, Waze və Google Maps ünvanı axtarmadan birbaşa bu nöqtəyə aparır.
  coords: '',
  instagram: 'https://www.instagram.com/sehid_vusal_memmedov_akademiya/',
}

const place = encodeURIComponent(contact.coords.replace(/\s/g, '') || contact.mapQuery)
export const googleMapsHref = `https://www.google.com/maps/dir/?api=1&destination=${place}`
// Waze quraşdırılıbsa tətbiq, yoxdursa waze.com açılır
export const wazeHref = `https://waze.com/ul?${contact.coords ? `ll=${place}&navigate=yes` : `q=${place}`}`

export const telHref = `tel:+${contact.wa}`
export const waHref = `https://wa.me/${contact.wa}`
