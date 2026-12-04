import type { MetadataRoute } from 'next';
import { base_url, web_site } from '@/helper/consts';

const locales = ['uk', 'ru'];

// Public, statically addressable pages. Route groups such as (website) do not
// appear in the resulting URLs. Dynamic product detail pages need product IDs
// from the backend and are intentionally not listed here.
const pages = [
  '',
  '/association',
  '/charitable-foundation',
  '/consultations',
  '/karmologist-himself',
  '/advanced-course',
  '/consulting-course',
  '/therapy-sessions',
  '/offline-meetings',
  '/offline-meetings/nailing',
  '/offline-meetings/retreat',
  '/offline-meetings/public-speeches',
  '/products',
  '/products/courses',
  '/products/courses/health-map-details',
  '/products/gifts',
  '/products/guides-and-books',
  '/products/meditations',
  '/calculator',
  '/calculator/compatibility-matrix',
  '/calculator/demon-matrix',
  '/calculator/groups-of-people-matrix',
  '/calculator/holistic-power-matrix',
  '/calculator/internal-karma-matrix',
  '/calculator/matrix-of-consciousness',
  '/calculator/matrix-of-soul',
  '/calculator/matrix-of-the-year',
  '/calculator/nine-tribes-matrix',
  '/calculator/parents-and-children-matrix',
  '/calculator/personal-matrix-of-fade',
  '/calculator/regression-matrix',
  '/calculator/sixteen-laws-of-karma-matrix',
  '/calculator/talisman-of-the-star-of-prosperity',
  '/offer',
  '/policy',
];

const productCollections = [
  { route: '/products/courses', endpoint: '/products/webinars/get-all' },
  { route: '/products/gifts', endpoint: '/products/gifts/get-all' },
  { route: '/products/guides-and-books', endpoint: '/products/guides-and-books/get-all' },
  { route: '/products/meditations', endpoint: '/products/meditations/get-all' },
];

async function getProductIds(endpoint: string): Promise<string[]> {
  try {
    const response = await fetch(`${base_url}${endpoint}`, {
      next: { revalidate: 3600 },
    });
    if (!response.ok) return [];

    const result: unknown = await response.json();
    const records = Array.isArray(result)
      ? result
      : result && typeof result === 'object'
        ? Object.values(result).find(Array.isArray)
        : undefined;

    if (!Array.isArray(records)) return [];

    return records
      .map((record) => {
        if (!record || typeof record !== 'object') return undefined;
        const item = record as { id?: unknown; _id?: unknown };
        const id = item.id ?? item._id;
        return typeof id === 'string' || typeof id === 'number' ? String(id) : undefined;
      })
      .filter((id): id is string => Boolean(id));
  } catch {
    // Keep the static sitemap available if a product API is temporarily down.
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const productIds = await Promise.all(
    productCollections.map(({ endpoint }) => getProductIds(endpoint)),
  );
  const productPages = productCollections.flatMap(({ route }, index) =>
    productIds[index].map((id) => `${route}/${encodeURIComponent(id)}`),
  );

  return locales.flatMap((locale) =>
    [...pages, ...productPages].map((page) => ({
      url: `${web_site}/${locale}${page}`,
      lastModified,
      changeFrequency: page === '' ? ('weekly' as const) : ('monthly' as const),
      priority: page === '' ? 1 : productPages.includes(page) ? 0.6 : 0.7,
    })),
  );
}
