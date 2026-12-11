import Site from '@/components/Site'
import JsonLd from '@/components/JsonLd'
import { langOf } from './layout'

// https://sayt/ → az, https://sayt/ru/ → ru
export default async function Page({ params }) {
  const lang = await langOf(params)
  return (
    <>
      <JsonLd lang={lang} />
      <Site lang={lang} />
    </>
  )
}
