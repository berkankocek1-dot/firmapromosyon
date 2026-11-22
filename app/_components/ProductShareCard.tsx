type ShareProduct = { title: string; slug: string; category: string; price?: number };
export default function ProductShareCard({ product, image, note }: { product: ShareProduct; image?: string; note: string }) {
 const name = product.title.split('|')[0].trim();
 const title = name.length > 100 ? name.slice(0, 97) + '…' : name;
 const code = product.title.match(/\b[A-ZÇĞİÖŞÜ]{1,6}\s*-\s*\d+[A-Z0-9]*(?:-\d+)?\b/i)?.[0].replace(/\s+/g, '');
 const hasPrice = typeof product.price === 'number' && Number.isFinite(product.price) && product.price > 0;
 return <div style={{width:1200,height:630,display:'flex',flexDirection:'column',background:'#fff',fontFamily:'FP',color:'#111827'}}>
  <div style={{height:100,display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 44px',borderBottom:'1px solid #e5e7eb'}}>
   <div style={{display:'flex',fontSize:36,fontWeight:700,color:'#000',letterSpacing:-1.4}}>FirmaPromosyon</div>
   <div style={{display:'flex',fontSize:19,color:'#6b7280'}}>KURUMSAL PROMOSYON ÜRÜNLERİ</div>
  </div>
  <div style={{display:'flex',height:454,padding:'24px 44px',gap:42}}>
   <div style={{width:450,height:406,display:'flex',alignItems:'center',justifyContent:'center',background:'#fff'}}>
    {image ? <img src={image} alt="" width={426} height={386} style={{objectFit:'contain'}} /> : <div style={{display:'flex',fontSize:27,color:'#6b7280'}}>Ürün detaylarını inceleyin</div>}
   </div>
   <div style={{width:620,display:'flex',flexDirection:'column',justifyContent:'center'}}>
    <div style={{display:'flex',alignItems:'center',gap:14,marginBottom:16,fontSize:19,color:'#6b7280'}}><span>{product.category}</span>{code && <span style={{background:'#f3f4f6',border:'1px solid #e5e7eb',padding:'6px 12px',borderRadius:8,color:'#374151'}}>{code}</span>}</div>
    <div style={{display:'flex',fontSize:title.length>75?33:38,fontWeight:700,lineHeight:1.15,letterSpacing:-0.8,marginBottom:22,color:'#000'}}>{title}</div>
    <div style={{display:'flex',alignItems:'baseline',gap:12,marginBottom:10}}><span style={{fontSize:hasPrice?50:40,fontWeight:700,color:'#000'}}>{hasPrice ? `${product.price!.toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2})} TL` : 'Teklif alın'}</span>{hasPrice && <span style={{fontSize:23,color:'#6b7280'}}>+ KDV / adet</span>}</div>
    <div style={{display:'flex',fontSize:18,lineHeight:1.35,color:'#6b7280',maxWidth:600,marginBottom:22}}>{hasPrice ? (note.length>165?note.slice(0,162)+'…':note) : 'Adedinize ve logo baskınıza özel fiyat isteyin.'}</div>
    <div style={{display:'flex',alignSelf:'flex-start',padding:'12px 20px',background:'#111',borderRadius:9,color:'#fff',fontSize:19,fontWeight:700}}>WhatsApp’tan hızlı teklif alın</div>
   </div>
  </div>
  <div style={{display:'flex',height:76,alignItems:'center',justifyContent:'space-between',background:'#080808',padding:'0 44px',color:'#fff',fontSize:23}}><span>firmapromosyon.com</span><span>WhatsApp 0535 050 91 28</span></div>
 </div>;
}
