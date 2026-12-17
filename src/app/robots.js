import { SITE } from '@/lib/site'

export const dynamic = 'force-static'

// Axtarış və cavab botları: saytın Google, ChatGPT, Claude və digər cavablarda görünməsi üçün hər şey açıqdır.
// Ayrıca yazılıb ki, kimsə sonradan "*" qaydasını sərtləşdirsə, bu botlar təsadüfən bağlanmasın.
const SEARCH_BOTS = [
  'Googlebot', 'Bingbot',
  'OAI-SearchBot', 'ChatGPT-User',       // ChatGPT axtarışı
  'Claude-SearchBot', 'Claude-User',     // Claude axtarışı
  'PerplexityBot', 'Perplexity-User',
]

// Model ÖYRƏDƏN botlar: mətnlər açıqdır, uşaqların şəkil və videoları isə bağlıdır.
// Axtarışda görünməyə təsir etmir (öyrətmə və axtarış botları ayrıdır).
const TRAINING_BOTS = ['GPTBot', 'ClaudeBot', 'Google-Extended', 'CCBot', 'Applebot-Extended', 'meta-externalagent']

export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      { userAgent: SEARCH_BOTS, allow: '/' },
      { userAgent: TRAINING_BOTS, allow: '/', disallow: ['/gallery/', '/videos/'] },
    ],
    ...(SITE && { sitemap: `${SITE}/sitemap.xml` }),
  }
}
