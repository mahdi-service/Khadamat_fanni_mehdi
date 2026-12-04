import { createFileRoute, notFound } from '@tanstack/react-router'
import { findService, site } from '../../data/site'
import { ServicePage } from '../../components/ServicePage'

export const Route = createFileRoute('/services/$slug')({
  loader: ({ params }) => {
    const service = findService(params.slug)
    if (!service) throw notFound()
    return service
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {}
    const url = `${site.url}/services/${loaderData.slug}`
    return {
      meta: [
        { title: `${loaderData.seoTitle} | ${site.name}` },
        { name: 'description', content: loaderData.seoDescription },
        { property: 'og:title', content: loaderData.seoTitle },
        { property: 'og:description', content: loaderData.seoDescription },
        { property: 'og:url', content: url },
      ],
      links: [{ rel: 'canonical', href: url }],
      scripts: [
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Service',
                name: loaderData.name,
                description: loaderData.seoDescription,
                serviceType: loaderData.name,
                areaServed: { '@type': 'City', name: 'شهر قدس' },
                provider: {
                  '@type': 'HomeAndConstructionBusiness',
                  name: site.name,
                  telephone: site.phoneTel,
                  url: site.url,
                },
                url,
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'خانه', item: `${site.url}/` },
                  { '@type': 'ListItem', position: 2, name: loaderData.name, item: url },
                ],
              },
            ],
          }),
        },
      ],
    }
  },
  component: ServiceRoute,
})

function ServiceRoute() {
  const service = Route.useLoaderData()
  return <ServicePage key={service.slug} service={service} />
}
