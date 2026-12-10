// Brend loqosu: public/logo-128.webp (~10 KB; orijinal public/logo.png 55 KB — Google/JSON-LD üçün saxlanılır).
// <svg> içində olduğu üçün həm adi yerdə, həm də başqa <svg>-nin (Badge) içində işləyir.
export default function Logo(props) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" {...props}>
      <image href="/logo-128.webp" x="0" y="0" width="120" height="120" />
    </svg>
  )
}
