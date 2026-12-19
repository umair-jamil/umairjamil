import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://umairjamil.vercel.app'

    return [
        {
            url: baseUrl,
            lastModified: new Date('2026-12-19'),
            changeFrequency: 'monthly',
            priority: 1,
        },
        // Add your other routes here, e.g.:
        // {
        //   url: `${baseUrl}/projects`,
        //   lastModified: new Date(),
        //   changeFrequency: 'monthly',
        //   priority: 0.8,
        // },
    ]
}
