import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { BRAND } from './src/data/brand.js'
import { themeCss, faviconDataUri, escapeHtml } from './src/lib/brand-utils.js'

// Γεμίζει τα __BRAND_*__ του index.html από το src/data/brand.js
// (τίτλος, περιγραφή, favicon, χρώματα θέματος ως CSS variables).
function brandHtml() {
  return {
    name: 'brand-html',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const values = {
          __BRAND_TITLE__: escapeHtml(BRAND.meta.title.en),
          __BRAND_DESCRIPTION__: escapeHtml(BRAND.meta.description.en),
          __BRAND_FAVICON__: faviconDataUri(BRAND),
          __BRAND_THEME_COLOR__: BRAND.colors.background,
          __BRAND_THEME_CSS__: themeCss(BRAND.colors),
        }
        return html.replace(/__BRAND_[A-Z_]+__/g, (token) => values[token] ?? token)
      },
    },
  }
}

export default defineConfig({
  plugins: [brandHtml(), react()],
})
