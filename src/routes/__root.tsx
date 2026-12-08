
import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { site } from '../data/site'
import { NotFoundPage } from '../components/NotFoundPage'

import '@fontsource-variable/vazirmatn'
import '../styles.css'

export const Route = createRootRoute({
  notFoundComponent: NotFoundPage,
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
      { title: site.title },
      { name: 'description', content: site.description },
      { name: 'robots', content: 'index, follow' },
      { name: 'theme-color', content: '#0a1a33' },
      { name: 'geo.region', content: 'IR-23' },
      { name: 'geo.placename', content: 'شهر قدس، تهران' },
      { name: 'google-site-verification', content: 'EOQMCZ3mGRYY-7w7rWR9jEnDEpgoA3RWSGtEAAdvJhQ' },
      { property: 'og:site_name', content: site.name },
      { property: 'og:locale', content: 'fa_IR' },
      { property: 'og:title', content: site.title },
      { property: 'og:description', content: site.description },
      { property: 'og:type', content: 'website' },
      { property: 'og:image', content: `${site.url}/.netlify/images?url=/img/hero.png&w=1200&fm=jpg` },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa-IR" dir="rtl">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
