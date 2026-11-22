import { ImageResponse } from 'next/og';
import sharp from 'sharp';
import ProductShareCard from '@/app/_components/ProductShareCard';
import { getProductShareFonts } from '@/app/_components/productShareFonts';
import { parseCategoryShareData } from '@/app/_components/categoryShareData';
import { categoryShareRoutes } from '@/app/_components/categoryShareRoutes';
export const runtime='nodejs';
export async function GET(_request:Request,{params}:{params:Promise<{slug:string}>}) {
 const {slug}=await params;
 if(!Object.hasOwn(categoryShareRoutes,slug)) return new Response('Kategori bulunamadı',{status:404});
 const route=categoryShareRoutes[slug];
 const page=await fetch('https://www.firmapromosyon.com'+route,{next:{revalidate:300},signal:AbortSignal.timeout(12000)});
 if(!page.ok)return new Response('Kategori yüklenemedi',{status:502});
 const data=parseCategoryShareData(await page.text());
 let image:string|undefined;
 if(data.image)try {
  const response=await fetch(new URL(data.image,'https://www.firmapromosyon.com'),{signal:AbortSignal.timeout(8000)});
  if(!response.ok)throw new Error('Görsel yüklenemedi');
  const png=await sharp(Buffer.from(await response.arrayBuffer()),{limitInputPixels:40000000}).rotate().resize(900,820,{fit:'inside',withoutEnlargement:true}).png().toBuffer();
  image=`data:image/png;base64,${png.toString('base64')}`;
 }catch(error){console.error('Kategori paylaşım görseli:',slug,error);}
 return new ImageResponse(<ProductShareCard product={{title:data.title,slug,category:'ÜRÜN KATEGORİSİ'}} image={image} note="" isCategory categoryCount={data.count} />,{width:1200,height:630,fonts:getProductShareFonts(),headers:{'Cache-Control':'public, max-age=300, s-maxage=300'}});
}
