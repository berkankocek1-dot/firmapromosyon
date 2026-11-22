import { ImageResponse } from 'next/og';
import sharp from 'sharp';
import { products } from '@/data/products';
import { isProductVisible } from '@/data/productVisibility';
import ProductShareCard from '@/app/_components/ProductShareCard';
import { getProductShareFonts } from '@/app/_components/productShareFonts';
import { getProductPriceNote } from '@/app/urunler/productPriceNotes';
export const runtime = 'nodejs';
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
 const { slug } = await params;
 const product = products.find(item => item.slug === slug);
 if (!product) return new Response('Ürün bulunamadı', { status:404 });
 let image: string | undefined;
 try {
  const imageUrl = new URL(product.image, 'https://www.firmapromosyon.com');
  const response = await fetch(imageUrl, { signal:AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error('Ürün görseli alınamadı');
  const bytes = Buffer.from(await response.arrayBuffer());
  const png = await sharp(bytes, {limitInputPixels:40000000}).rotate().resize(900,820,{fit:'inside',withoutEnlargement:true}).png().toBuffer();
  image = `data:image/png;base64,${png.toString('base64')}`;
 } catch (error) { console.error('Ürün paylaşım görseli:', product.slug, error); }
 return new ImageResponse(<ProductShareCard product={{...product,price:isProductVisible(product)?product.price:undefined}} image={image} note={getProductPriceNote(product.slug)} />, {width:1200,height:630,fonts:getProductShareFonts(),headers:{'Cache-Control':'public, max-age=3600, s-maxage=86400'}});
}
