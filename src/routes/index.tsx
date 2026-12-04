import { createFileRoute } from '@tanstack/react-router'
import { HomePage } from '../components/HomePage'
import { faqs, services, site } from '../data/site'

const businessJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['HomeAndConstructionBusiness', 'HVACBusiness', 'Plumber'],
      '@id': `${site.url}/#business`,
      name: site.name,
      alternateName: site.nameLatin,
      description: site.description,
      url: `${site.url}/`,
      telephone: site.phoneTel,
      image: `${site.url}/img/hero.png`,
      priceRange: '$$',
      address: {
        '@type': 'PostalAddress',
        streetAddress: site.streetAddress,
        addressLocality: site.city,
        addressRegion: site.region,
        addressCountry: 'IR',
      },
      areaServed: [
        { '@type': 'City', name: 'شهر قدس' },
        { '@type': 'AdministrativeArea', name: 'استان تهران' },
      ],
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Saturday',
            'Sunday',
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
          ],
          opens: '10:00',
          closes: '23:00',
        },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'خدمات فنی مهدی',
        itemListElement: services.map((s) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: s.name,
            url: `${site.url}/services/${s.slug}`,
          },
        })),
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
}

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { property: 'og:url', content: `${site.url}/` },
      {
        name: 'google-site-verification',
        content: 'EPnnLIDFYWAY5zrq_KaLuD2qg3UlUeZQPhfSNVINIWA',
      },
    ],
    links: [{ rel: 'canonical', href: `${site.url}/` }],
    scripts: [
      { type: 'application/ld+json', children: JSON.stringify(businessJsonLd) },
    ],
  }),
  component: HomePage,
})
