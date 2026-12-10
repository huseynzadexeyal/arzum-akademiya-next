import RootDocument from '@/components/RootDocument'
import { pageMetadata, viewport as vp } from '@/lib/seo'

export const metadata = pageMetadata('az')
export const viewport = vp

export default function Layout({ children }) {
  return <RootDocument lang="az">{children}</RootDocument>
}
