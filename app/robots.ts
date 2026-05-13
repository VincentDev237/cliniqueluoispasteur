import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/*.json$'],
    },
    sitemap: 'https://www.clinique-louis-pasteur-de-boko.com/sitemap.xml',
  }
}
