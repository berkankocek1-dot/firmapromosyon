import { createHash } from 'node:crypto';
import { isProductVisible } from '@/data/productVisibility';
import type { Product } from '@/data/products';
export function getProductShareImageUrl(product: Product) {
 const version = createHash('sha256').update(JSON.stringify([5, isProductVisible(product), product.slug, product.title, product.category, product.price ?? null, product.image, process.env.VERCEL_GIT_COMMIT_SHA ?? 'local'])).digest('hex').slice(0,16);
 return `https://www.firmapromosyon.com/api/urun-paylasim/${encodeURIComponent(product.slug)}?v=${version}`;
}
