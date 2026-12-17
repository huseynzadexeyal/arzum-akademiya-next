import js from '@eslint/js'
import next from '@next/eslint-plugin-next'
import react from 'eslint-plugin-react'
import hooks from 'eslint-plugin-react-hooks'
import a11y from 'eslint-plugin-jsx-a11y'
import globals from 'globals'

// Kod yoxlaması: npm run lint
// - next: Next.js qaydaları, - react-hooks: effekt/ref səhvləri, - jsx-a11y: əlçatanlıq
export default [
  { ignores: ['.next', 'out', 'node_modules', 'public'] },
  js.configs.recommended,
  {
    files: ['src/**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: 'module',
      globals: { ...globals.browser, process: 'readonly' },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { '@next/next': next, react, 'react-hooks': hooks, 'jsx-a11y': a11y },
    settings: { react: { version: '19' } },
    rules: {
      ...next.configs.recommended.rules,
      ...next.configs['core-web-vitals'].rules,
      ...react.configs.recommended.rules,
      ...react.configs['jsx-runtime'].rules,
      ...hooks.configs.recommended.rules,
      ...a11y.flatConfigs.recommended.rules,
      'react/prop-types': 'off',
      // Statik export: Next şəkil serveri yoxdur, şəkilləri scripts/images.mjs hazırlayır (WebP + srcset)
      '@next/next/no-img-element': 'off',
      // App Router-də <head> RootDocument-də düzgündür (bu qayda köhnə Pages Router üçündür)
      '@next/next/no-head-element': 'off',
      'no-unused-vars': ['warn', { varsIgnorePattern: '^_' }],
    },
  },
  {
    // Node mühitində işləyən fayllar
    files: ['*.{js,mjs}', 'scripts/**/*.mjs', 'src/lib/**/*.{js,mjs}', 'src/app/**/*.js'],
    languageOptions: { ecmaVersion: 2023, sourceType: 'module', globals: globals.node },
  },
]
