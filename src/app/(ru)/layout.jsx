import RootDocument from '@/components/RootDocument'
import { pageMetadata, viewport as vp } from '@/lib/seo'

export const metadata = pageMetadata('ru')
export const viewport = vp

export default function Layout({ children }) {
  return <RootDocument lang="ru">{children}</RootDocument>
}
