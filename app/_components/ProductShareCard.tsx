type ShareProduct = { title: string; slug: string; category: string; price?: number };
export default function ProductShareCard({ product, image, note, isCategory = false, categoryCount }: { product: ShareProduct; image?: string; note: string; isCategory?: boolean; categoryCount?: number }) {
 const name=product.title.split('|')[0].trim();
 const title=name.length>100?name.slice(0,97)+'…':name;
 const code=!isCategory&&product.title.match(/\b[A-ZÇĞİÖŞÜ]{1,6}\s*-\s*\d+[A-Z0-9]*(?:-\d+)?\b/i)?.[0].replace(/\s+/g,'');
 const hasPrice=typeof product.price==='number'&&Number.isFinite(product.price)&&product.price>0;
 const label=isCategory?(typeof categoryCount==='number'?`${categoryCount} ürün`:'Koleksiyonu keşfedin'):hasPrice?`${product.price!.toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2})} TL`:'Özel teklif alın';
 const detail=isCategory?'Logo baskılı modelleri karşılaştırın. Toplu sipariş için teklif alın.':hasPrice?note:'Adedinize ve logo baskınıza özel fiyat isteyin.';
 return <div style={{display:'flex',position:'relative',width:1200,height:630,background:'#fff',color:'#111',fontFamily:'FP'}}>
  <div style={{display:'flex',position:'absolute',left:42,top:27,height:42,alignItems:'center',gap:12}}>
   <span style={{display:'flex',alignItems:'center',justifyContent:'center',width:42,height:42,background:'#111',borderRadius:10,color:'#fff',fontSize:21,fontWeight:700}}>FP</span>
   <span style={{fontSize:27,fontWeight:700,letterSpacing:-1}}>FirmaPromosyon</span>
  </div>
  <div style={{display:'flex',position:'absolute',right:44,top:38,fontSize:18,color:'#6b7280'}}>{isCategory?'ÜRÜN KATEGORİSİ':product.category}</div>
  <div style={{display:'flex',position:'absolute',left:42,top:82,width:1116,height:316,alignItems:'center',justifyContent:'center'}}>
   {image?<img src={image} alt="" width={1060} height={310} style={{objectFit:'contain'}}/>:<span style={{fontSize:27,color:'#6b7280'}}>Modelleri ve ürün detaylarını inceleyin</span>}
  </div>
  <div style={{display:'flex',position:'absolute',left:42,right:42,top:416,height:1,background:'#e5e7eb'}}/>
  <div style={{display:'flex',position:'absolute',left:44,top:435,width:730,flexDirection:'column'}}>
   {code&&<span style={{display:'flex',alignSelf:'flex-start',fontSize:15,color:'#6b7280',letterSpacing:1,marginBottom:9}}>{code}</span>}
   <span style={{fontSize:title.length>75?29:33,fontWeight:700,lineHeight:1.13,letterSpacing:-0.7}}>{title}</span>
  </div>
  <div style={{display:'flex',position:'absolute',right:44,top:444,width:330,flexDirection:'column',alignItems:'flex-end'}}>
   <span style={{fontSize:hasPrice&&!isCategory?43:34,fontWeight:700,letterSpacing:-1}}>{label}</span>
   <span style={{fontSize:18,color:'#6b7280',marginTop:8}}>{isCategory?'Kategori modelleri':hasPrice?'+ KDV / adet':'Logo baskılı toplu sipariş'}</span>
  </div>
  <div style={{display:'flex',position:'absolute',left:44,top:560,width:1112,fontSize:16,color:'#6b7280',lineHeight:1.3}}>{detail.length>165?detail.slice(0,162)+'…':detail}</div>
  <div style={{display:'flex',position:'absolute',left:44,bottom:14,fontSize:15,color:'#374151',letterSpacing:0.4}}>firmapromosyon.com</div>
 </div>;
}
