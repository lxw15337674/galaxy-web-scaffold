import { MetadataRoute } from 'next';
import { LOCALES } from '@/i18n/config';
import { toAbsoluteUrl } from '@/lib/seo/site-origin';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const localizedPaths = ['/', '/starter', '/data'];

  return LOCALES.flatMap((locale) =>
    localizedPaths.map((pathname, index) => ({
      url: toAbsoluteUrl(pathname === '/' ? `/${locale}` : `/${locale}${pathname}`),
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: index === 0 ? 0.9 : 0.7,
    })),
  );
}
