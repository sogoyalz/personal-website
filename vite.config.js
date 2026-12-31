import { createHash } from 'node:crypto'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Adds a content security policy to the built page: everything must come from
// this site, and inline scripts run only if their exact text was hashed here.
function contentSecurityPolicy() {
  return {
    name: 'content-security-policy',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        const hashes = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
          .map(([, code]) => `'sha256-${createHash('sha256').update(code).digest('base64')}'`)
        const policy = [
          "default-src 'self'",
          `script-src 'self' ${hashes.join(' ')}`,
          "style-src 'self'",
          "object-src 'none'",
          "base-uri 'none'",
          "form-action 'none'",
        ].join('; ')
        const charset = '<meta charset="UTF-8" />'
        if (!html.includes(charset)) throw new Error('index.html has no charset tag to put the policy after')
        return html.replace(charset, () => `${charset}\n    <meta http-equiv="Content-Security-Policy" content="${policy}" />`)
      },
    },
  }
}

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/personal-website/' : '/',
  // Inlined assets would be data: URLs, which the policy blocks.
  build: { assetsInlineLimit: 0 },
  plugins: [react(), tailwindcss(), contentSecurityPolicy()],
})
