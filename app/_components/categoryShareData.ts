export function decodeShareText(text: string): string {
 return text.replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(Number(n))).replace(/\s+/g,' ').trim();
}
export function parseCategoryShareData(html: string) {
 const title = decodeShareText(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || 'Promosyon Ürünleri');
 let count: number | undefined;
 function inspect(data: unknown) {
  if (!data || typeof data !== 'object') return;
  if (Array.isArray(data)) { data.forEach(inspect);return; }
  const item = data as Record<string,unknown>;
  if (item['@type']==='ItemList' && typeof item.numberOfItems==='number') count ??= item.numberOfItems;
  if (item['@type']==='CollectionPage') inspect(item.mainEntity);
  if (item['@graph']) inspect(item['@graph']);
 }
 for(const match of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
  try { inspect(JSON.parse(match[1])); } catch { /* unrelated invalid schema */ }
 }
 const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || html;
 if (count===undefined) { const found=decodeShareText(main).match(/\b(\d+)\s+ürün\s+gösteriliyor/i);if(found)count=Number(found[1]); }
 const firstImg=main.match(/<img\b[^>]*\bsrc="([^"]+)"/i)?.[1];
 let image=firstImg?.replace(/&amp;/g,'&');
 if(image) { const url=new URL(image,'https://www.firmapromosyon.com'); if(url.pathname==='/_next/image')image=url.searchParams.get('url')||image; }
 return {title,count,image};
}
