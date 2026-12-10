import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      // 'server-only' Next xaricində xəta atır; testlərdə boş modul kimi işləyir
      'server-only': fileURLToPath(new URL('./scripts/empty.mjs', import.meta.url)),
    },
  },
  test: { include: ['src/**/*.test.js', 'scripts/**/*.test.mjs'] },
})
