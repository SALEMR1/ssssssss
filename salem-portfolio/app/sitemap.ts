import type { MetadataRoute } from 'next';
import projectsData from '@/data/projects.json';
import type { Project } from '@/lib/types';

const SITE_URL = 'https://salemrizk.online';
const NOW = new Date('2026-09-29'); // last deploy date

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL,                         lastModified: NOW, changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${SITE_URL}/about`,              lastModified: NOW, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/projects`,           lastModified: NOW, changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${SITE_URL}/pricing`,            lastModified: NOW, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITE_URL}/contact`,            lastModified: NOW, changeFrequency: 'monthly', priority: 0.95 },
    { url: `${SITE_URL}/dev`,                lastModified: NOW, changeFrequency: 'monthly', priority: 0.75 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = (projectsData as Project[]).map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    lastModified: new Date(`${project.year}-09-01`),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...projectRoutes];
}
