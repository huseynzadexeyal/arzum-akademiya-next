// Qırmızı qərənfil (şəhid xatirəsinin simvolu). Emoji-lərdə qərənfil yoxdur, ona görə SVG-dir.
export default function Carnation(props) {
  return (
    <svg viewBox="0 0 40 72" width="26" height="46" aria-hidden="true" focusable="false" {...props}>
      {/* saplaq və yarpaqlar */}
      <path d="M20 30 C20 44 19 56 20 70" fill="none" stroke="#3f8f2b" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M20 50 C13 46 9 47 6 51 C11 53 16 53 20 50 Z" fill="#4fa83a" />
      <path d="M20 42 C26 38 31 39 34 42 C29 45 24 45 20 42 Z" fill="#4fa83a" />
      {/* kasa */}
      <path d="M14 22 L20 34 L26 22 Z" fill="#3f8f2b" />
      {/* dişli ləçəklər: arxa, orta, ön qat */}
      <path d="M5 16 L8 9 L11 14 L14 5 L17 12 L20 3 L23 12 L26 5 L29 14 L32 9 L35 16 C32 24 8 24 5 16 Z" fill="#9b0f22" />
      <path d="M7 19 L10 12 L13 17 L16 9 L20 15 L24 9 L27 17 L30 12 L33 19 C29 26 11 26 7 19 Z" fill="#c8102e" />
      <path d="M10 22 L13 16 L16 20 L20 13 L24 20 L27 16 L30 22 C26 28 14 28 10 22 Z" fill="#e8233f" />
      <path d="M14 21 L17 18 L20 21 L23 18 L26 21" fill="none" stroke="#ff6b7d" strokeWidth="1" strokeLinejoin="round" />
    </svg>
  )
}
