import type { MetadataRoute } from 'next';

const SITE_URL = 'https://salemrizk.online';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
      // Allow AI crawlers explicitly for GEO (Generative Engine Optimization)
      { userAgent: 'GPTBot',         allow: '/' },
      { userAgent: 'ChatGPT-User',   allow: '/' },
      { userAgent: 'ClaudeBot',      allow: '/' },
      { userAgent: 'anthropic-ai',   allow: '/' },
      { userAgent: 'PerplexityBot',  allow: '/' },
      { userAgent: 'cohere-ai',      allow: '/' },
      { userAgent: 'Googlebot',      allow: '/' },
      { userAgent: 'Bingbot',        allow: '/' },
      { userAgent: 'Applebot',       allow: '/' },
    ],
    sitemap: [
      `${SITE_URL}/sitemap.xml`,
      `${SITE_URL}/image-sitemap.xml`,
    ],
  };
}
