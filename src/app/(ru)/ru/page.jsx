import Site from '@/components/Site'
import JsonLd from '@/components/JsonLd'

// Rus dili: https://sayt/ru/
export default function Page() {
  return (
    <>
      <JsonLd lang="ru" />
      <Site lang="ru" />
    </>
  )
}
