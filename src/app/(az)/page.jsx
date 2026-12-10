import Site from '@/components/Site'
import JsonLd from '@/components/JsonLd'

// Azərbaycan dili: https://sayt/
export default function Page() {
  return (
    <>
      <JsonLd lang="az" />
      <Site lang="az" />
    </>
  )
}
