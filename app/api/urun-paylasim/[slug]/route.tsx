import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { products } from '@/data/products';
import ProductShareCard from '@/app/_components/ProductShareCard';
import { getProductPriceNote } from '@/app/urunler/productPriceNotes';
export const runtime = 'nodejs';
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
 const { slug } = await params;
 const product = products.find(item => item.slug === slug);
 if (!product) return new Response('Ürün bulunamadı', { status:404 });
 let image: string | undefined;
 try {
  let bytes: Buffer;
  if (/^https?:\/\//i.test(product.image)) {
   const response = await fetch(product.image, { signal:AbortSignal.timeout(8000) });
   if (!response.ok) throw new Error('Ürün görseli alınamadı');
   bytes = Buffer.from(await response.arrayBuffer());
  } else {
   const publicRoot = path.resolve(process.cwd(),'public');
   const localFile = path.resolve(publicRoot,'.'+decodeURIComponent(product.image));
   if (!localFile.startsWith(publicRoot+path.sep)) throw new Error('Geçersiz görsel yolu');
   try { bytes = await readFile(localFile); }
   catch {
    const response = await fetch(new URL(product.image,'https://www.firmapromosyon.com'), { signal:AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error('Ürün görseli alınamadı');
    bytes = Buffer.from(await response.arrayBuffer());
   }
  }
  const png = await sharp(bytes, {limitInputPixels:40000000}).rotate().resize(900,820,{fit:'inside',withoutEnlargement:true}).png().toBuffer();
  image = `data:image/png;base64,${png.toString('base64')}`;
 } catch (error) { console.error('Ürün paylaşım görseli:', product.slug, error); }
 const fonts = await Promise.all(([['FP-Regular.ttf',400],['FP-Bold.ttf',700]] as const).map(async ([filename,weight]) => {
  let data: Buffer;
  try { data = await readFile(path.join(process.cwd(),'public','share-card',filename)); }
  catch {
   const response = await fetch(`https://www.firmapromosyon.com/share-card/${filename}`,{signal:AbortSignal.timeout(8000)});
   if (!response.ok) throw new Error('Paylaşım fontu alınamadı');
   data = Buffer.from(await response.arrayBuffer());
  }
  return {name:'FP',weight,style:'normal' as const,data:new Uint8Array(data).buffer};
 }));
 return new ImageResponse(<ProductShareCard product={product} image={image} note={getProductPriceNote(product.slug)} />, {width:1200,height:630,fonts,headers:{'Cache-Control':'public, max-age=3600, s-maxage=86400'}});
}
