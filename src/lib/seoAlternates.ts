import { routesConfig } from '../config/routes';
import { getAllProducts } from '../services/api/products';
import { getAllRecipes } from '../services/api/recipes';

export function formatDocumentTitle(title?: string): string {
  if (!title) return 'Zambos';
  return title.includes('Zambos') ? title : `${title} | Zambos`;
}

export async function getAlternatePath(
  pathname: string,
  currentLang: 'es' | 'us',
  toLang: 'es' | 'us'
): Promise<string | undefined> {
  if (currentLang === toLang) return pathname;

  const segs = pathname.split('/').filter(Boolean);
  const slug = segs[1] || '';
  if (!slug) return `/${toLang}/`;

  const route = routesConfig.find((item) => item.slugs[currentLang] === slug);
  const toSlug = route?.slugs[toLang];
  if (!route || !toSlug) return undefined;

  const rest = segs.slice(2);
  if (rest.length === 0) return `/${toLang}/${toSlug}/`;

  const detailId = rest.length === 1 ? rest[0] : '';
  if (!detailId) return undefined;

  if (route.id === 'recipes') {
    const recipes = await getAllRecipes(toLang);
    const exists = recipes.some((r) => r.slug === detailId || r.id === detailId);
    return exists ? `/${toLang}/${toSlug}/${detailId}/` : undefined;
  }

  if (route.id === 'products') {
    const products = await getAllProducts(toLang);
    const exists = products.some((p) => p.slug === detailId || p.id === detailId);
    return exists ? `/${toLang}/${toSlug}/${detailId}/` : undefined;
  }

  return undefined;
}
