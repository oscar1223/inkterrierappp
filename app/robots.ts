import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://inkterrier.com'

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/dashboard/', '/crm/', '/book/debug/', '/book/test/', '/test-db/', '/test-flow/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}

