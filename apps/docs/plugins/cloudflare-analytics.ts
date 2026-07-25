import type { Plugin } from 'vite'

const cloudflareAnalyticsSnippet = `
<script
  defer
  src="https://static.cloudflareinsights.com/beacon.min.js"
  data-cf-beacon='{"token": "6b0750c8a044412cb1993ad5c4524a61"}'>
</script>
`

function cloudflareAnalytics(): Plugin {
  return {
    name: 'vite-plugin-cloudflare-analytics',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        if (html.includes('cloudflareinsights.com/beacon.min.js')) {
          return html
        }

        return html.replace('</body>', `${cloudflareAnalyticsSnippet}</body>`)
      },
    },
  }
}

export default cloudflareAnalytics
