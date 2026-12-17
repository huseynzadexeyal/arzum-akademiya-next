import { describe, expect, it } from 'vitest'
import robots from '@/app/robots'

// Kimsə robots.js-i dəyişəndə sayt ChatGPT, Claude və ya Google-dan təsadüfən bağlanmasın
describe('robots.txt', () => {
  const { rules } = robots()
  const ruleFor = (bot) => rules.find((r) => [r.userAgent].flat().includes(bot))
  it.each(['*', 'Googlebot', 'Bingbot', 'OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User'])('%s üçün bütün sayt açıqdır', (bot) => {
    expect(ruleFor(bot)).toMatchObject({ allow: '/' })
    expect(ruleFor(bot).disallow).toBeUndefined()
  })
  it.each(['GPTBot', 'ClaudeBot', 'Google-Extended'])('%s uşaq şəkil və videolarını götürə bilməz', (bot) => {
    expect(ruleFor(bot).disallow).toEqual(['/gallery/', '/videos/'])
  })
})
