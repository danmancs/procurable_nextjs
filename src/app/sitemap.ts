import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://procurable.group';
  const routes: Array<[
    string,
    MetadataRoute.Sitemap[number]['changeFrequency'],
    number,
  ]> = [
    ['', 'monthly', 1],
    ['/project-experience', 'monthly', 0.9],
    ['/about-us', 'yearly', 0.7],
    ['/contact', 'yearly', 0.6],
    ['/marine', 'monthly', 0.6],
    ['/survey', 'monthly', 0.5],
    ['/engineering', 'monthly', 0.5],
    ['/guides', 'monthly', 0.4],
    ['/privacy', 'yearly', 0.2],
  ];

  return routes.map(([path, changeFrequency, priority]) => ({
    url: `${baseUrl}${path}`,
    changeFrequency,
    priority,
  }));
}
