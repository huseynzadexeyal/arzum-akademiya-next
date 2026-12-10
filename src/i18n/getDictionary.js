import 'server-only'
import { T } from '@/data/i18n'

// Yalnız serverdə işləyir ('server-only' səhv idxalı build zamanı tutur).
// Server komponentləri mətnləri buradan alır, client komponentlərinə isə AppProvider ötürür.
export const LOCALES = Object.keys(T)
export const getDictionary = (lang) => T[lang] ?? T.az
