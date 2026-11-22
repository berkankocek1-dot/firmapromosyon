import FpCategoryCatalog from "../_components/FpCategoryCatalog";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { visibleProducts } from "@/data/productVisibility";
import { sortProductsByCode } from "@/data/productSorting";
import { isPrintedNotepad } from "@/data/matbaaSubcategories";

const CATEGORY = "Matbaa Ürünleri";
const SITE_URL = "https://www.firmapromosyon.com";
const PAGE_URL = SITE_URL + "/promosyon-bloknot";
const title = "Promosyon Bloknot Modelleri ve Fiyatları";
const description = "Logo baskılı dik, tutkallı, taç kapaklı ve üstten spiralli promosyon bloknotları karşılaştırın. Kağıt, kapak ve adet bilgileriyle toptan teklif alın.";
const faqItems = [{"question": "Bu sayfada hangi bloknotlar bulunur?", "answer": "MTB-140 dik bloknot, MTB-150 üstten tutkallı, MTB-160 ve MTB-170 taç kapaklı, MTB-180 üstten spiralli modeller bulunur. Küp bloknotlar ayrı sayfada karşılaştırılır."}, {"question": "Bloknotlar kaç yaprak?", "answer": "MTB-140 için 100 yaprak; MTB-150, MTB-160, MTB-170 ve MTB-180 için 50 yaprak belirtilir."}, {"question": "MTB-140 ölçüsü kesin mi?", "answer": "Dış kutu 9 × 13 cm, iç sayfa 8,8 × 14 cm olarak verilmiştir. Ölçülerin birlikte uygunluğu sipariş öncesinde teyit edilmelidir."}, {"question": "MTB-160 ile MTB-170 farkı nedir?", "answer": "İkisi de 14 × 21 cm, 50 yaprak ve üstten perforaj bilgisiyle sunulur. MTB-170’de taç kapağa ek olarak yandan koruyucu kapak belirtilir."}, {"question": "Bloknotlar yapışkanlı notluk mu?", "answer": "Bu modellerde yapışkanlı not özelliği belirtilmez. Tutkallı cilt, yaprakların yapışkanlı not kağıdı olduğu anlamına gelmez."}, {"question": "Baskı fiyatı ve minimum sipariş nedir?", "answer": "Mevcut kayıtlarda sabit liste fiyatı bulunmaz. Baskı, adet, kapak ve tasarım kapsamıyla teklif alınır; minimum adet ve termin üretim planına göre belirlenir."}];
export const metadata: Metadata = {
twitter:{card:"summary_large_image",images:[{url:"https://www.firmapromosyon.com/api/kategori-paylasim/promosyon-bloknot?v=2",width:1200,height:630,type:"image/png",alt:"FirmaPromosyon kategori modelleri"}]},

 title, description, alternates: { canonical: PAGE_URL },
 openGraph: {images: [{url:"https://www.firmapromosyon.com/api/kategori-paylasim/promosyon-bloknot?v=2",width:1200,height:630,type:"image/png",alt:"FirmaPromosyon kategori modelleri"}],  title, description, url: PAGE_URL, type: "website", locale: "tr_TR", siteName: "FirmaPromosyon" },
};
function JsonLd({ data }: { data: Record<string, unknown> }) {
 return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
export default function Page() {
 const list = sortProductsByCode(visibleProducts.filter(p => p.category === CATEGORY).filter(isPrintedNotepad));
 return <div className="bg-white text-gray-900"><div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
  <JsonLd data={{ "@context":"https://schema.org", "@type":"BreadcrumbList", itemListElement:[
   {"@type":"ListItem",position:1,name:"Ana Sayfa",item:SITE_URL+"/"},
   {"@type":"ListItem",position:2,name:"Matbaa Ürünleri",item:SITE_URL+"/promosyon-matbaa-urunleri"},
   {"@type":"ListItem",position:3,name:"Bloknot",item:PAGE_URL}
  ] }} />
  <JsonLd data={{ "@context":"https://schema.org", "@type":"CollectionPage",name:title,description,url:PAGE_URL,mainEntity:{"@type":"ItemList",numberOfItems:list.length,itemListElement:list.map((p,i)=>({"@type":"ListItem",position:i+1,name:p.title,url:SITE_URL+"/urunler/"+p.slug}))} }} />
  <JsonLd data={{ "@context":"https://schema.org", "@type":"FAQPage",mainEntity:faqItems.map(x=>({"@type":"Question",name:x.question,acceptedAnswer:{"@type":"Answer",text:x.answer}})) }} />
  <section className="rounded-2xl bg-gray-50 px-6 py-6 text-black md:px-8 border border-gray-200">
   <nav aria-label="İçerik yolu" className="text-sm"><Link href="/" className="underline">Ana Sayfa</Link> / <Link href="/promosyon-matbaa-urunleri" className="underline">Matbaa Ürünleri</Link> / Bloknot</nav><div className="mt-4 grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_280px]"><div>
   <h1 className="text-[26px] font-extrabold leading-tight text-black sm:text-[32px]">Logo Baskılı Promosyon Bloknot Modelleri</h1>
   <p className="mt-3 max-w-3xl leading-7 text-gray-600">Dik masaüstü, üstten tutkallı, taç kapaklı ve üstten spiralli bloknotları kullanım biçimine göre karşılaştırın. Toplantı, eğitim ve kurumsal dağıtımlar için kağıt, kapak ve logo tasarımınızla teklif alın.</p>
   <div className="mt-6 flex flex-wrap gap-3"><Link href="/kurumsal-teklif-al" className="inline-flex min-h-11 items-center rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-gray-800">Toplu Sipariş İçin Teklif Al</Link><Link href="/promosyon-matbaa-urunleri" className="rounded-full border border-gray-200 px-5 py-3 text-sm font-semibold text-black">Tüm Matbaa Ürünleri</Link></div>
  </div>{list[0] && <div className="relative hidden h-52 w-full lg:block"><Image src="/category-heroes/clean/promosyon-100-yaprakli-dik-bloknot-mtb-140-clean.webp" alt={list[0].title} fill unoptimized sizes="280px" className="object-contain mix-blend-multiply" /></div>}</div></section>

  <FpCategoryCatalog anchorId="promosyon-bloknot-modelleri" showPrices={true} products={list.map(p => ({id:p.id,slug:p.slug,title:p.title,image:p.image,category:p.category,shortDesc:p.shortDesc,price:p.price,priceNote:"Fiyatlar baskı hariçtir. Avantajlı fiyat için WhatsApp’tan yazın."}))} />
  <section className="mt-12 space-y-5 rounded-2xl bg-gray-50 px-6 py-8 leading-7 text-gray-600 md:px-8 border border-gray-200">
<h2 className="text-2xl font-bold text-black">Bloknot Seçerken Neler Karşılaştırılmalı?</h2>
<p>Dik masaüstü, üstten tutkallı, taç kapaklı ve üstten spiralli bloknotları kullanım biçimine göre karşılaştırın. Toplantı, eğitim ve kurumsal dağıtımlar için kağıt, kapak ve logo tasarımınızla teklif alın.</p>
<div className="overflow-x-auto"><table className="w-full min-w-[560px] text-left text-sm"><caption className="sr-only">Bloknot model karşılaştırması</caption><thead><tr><th scope="col" className="p-3">Model</th><th scope="col" className="p-3">Ölçü ve kapasite</th><th scope="col" className="p-3">Yapı</th></tr></thead><tbody>{[["MTB-140", "100 yaprak; kesin ölçü teyit edilir", "Dik masaüstü; 120 gr 1. hamur"], ["MTB-150", "14 × 21 cm; 50 yaprak", "Üstten tutkallı; 80 gr 1. hamur"], ["MTB-160", "14 × 21 cm; 50 yaprak", "Taç kapak; üstten perforaj; 350 gr mat kuşe"], ["MTB-170", "14 × 21 cm; 50 yaprak", "Taç ve yandan kapak; üstten perforaj"], ["MTB-180", "14 × 21 cm; 50 yaprak", "Üstten spiral; 350 gr Amerikan Bristol kapak"]].map(([model,size,detail])=><tr key={model} className="border-t border-gray-200"><th scope="row" className="p-3 font-semibold">{model}</th><td className="p-3">{size}</td><td className="p-3">{detail}</td></tr>)}</tbody></table></div>
<h3 className="text-xl font-bold text-black">Dik Masaüstü Bloknot ile Taşınabilir Modeller</h3>
<p>MTB-140, 100 yaprak ve 120 gr birinci hamur iç kağıtla dik masaüstü kullanımına yönelik sunulur. Ürün kaydında dış kutu 9 × 13 cm, iç sayfa 8,8 × 14 cm olarak verildiğinden bu ölçülerin birlikte uygunluğu sipariş öncesinde teyit edilmelidir. Kesin ölçüyü varsayarak paket veya tasarım hazırlamayın.</p>
<p>MTB-150, MTB-160, MTB-170 ve MTB-180 için belirtilen ölçü 14 × 21 cm, kapasite 50 yapraktır. Ortak ölçüye rağmen cilt ve kapak yapıları farklıdır. Toplantıda taşımak, eğitimde dağıtmak veya masada kullanmak için seçim yaparken bu ayrımı dikkate alın.</p>
<h3 className="text-xl font-bold text-black">Tutkallı, Perforajlı ve Spiralli Yapı</h3>
<p>MTB-150 üstten tutkallı ve karton alt destekli modeldir. MTB-160 taç kapak ile üstten perforajlı yapıyı; MTB-170 ise taç kapak ve yandan koruyucu kapağı üstten perforajla birleştirir. Bu modellerin sayfa ayırma ve kapak kullanım biçimleri aynı değildir.</p>
<p>MTB-180 üstten spiral ciltle sunulur. Sayfaları çevirerek not almak isteyenler için diğer ciltlerle karşılaştırılabilir. Spiral olması yapışkanlı not bölümü bulunduğu anlamına gelmez. Not kağıdı veya başka aksesuar isteniyorsa paket kapsamını ayrıca belirtin.</p>
<h3 className="text-xl font-bold text-black">Kağıt, Kapak ve Logo Tasarımı</h3>
<p>MTB-150–MTB-180 modellerinin iç kağıdı 80 gr birinci hamur olarak belirtilir. MTB-160 ve MTB-170 350 gr mat kuşe kapak; MTB-180 350 gr Amerikan Bristol kapak bilgisiyle sunulur. Mat veya parlak selefon seçeneklerini ilgili modelin baskı ve kapak kapsamıyla birlikte netleştirin.</p>
<p>Kapak ve iç sayfa baskısını ayrı tanımlayın. Logo dosyası, baskı yönü, renk sayısı ve istenen iletişim bilgileri fiyatlandırmadan önce belirlenir. Ürün ölçüsü kullanılabilir baskı alanı değildir; spiral, tutkal ve perforaj kenarları tasarım yerleşiminde dikkate alınır.</p>
<h3 className="text-xl font-bold text-black">Promosyon Bloknot Fiyatları ve Toplu Sipariş</h3>
<p>Mevcut ürün kayıtlarında sabit fiyat bulunmadığı için bu modellerde güncel teklif istenir. Adet, model, kapak, iç sayfa tasarımı ve paketleme talebi fiyatı belirler. Baskı, KDV ve teslimat kapsamını toplam teklifte açıkça netleştirin.</p>
<p>Minimum sipariş ve teslim süresi için sabit bir rakam verilmemiştir. Üretim planı, miktar ve tasarım onayına göre termin belirlenir. Teklif talebine logo dosyanızı, teslim yerini ve ihtiyaç tarihinizi ekleyin.</p>
<p>Diğer üretim seçenekleri için <Link href="/promosyon-matbaa-urunleri" className="font-semibold text-black underline">matbaa ürünlerini</Link>; farklı not alma ihtiyaçları için <Link href="/promosyon-kup-bloknot" className="font-semibold text-black underline">küp bloknotları</Link> inceleyebilirsiniz.</p>
</section>
  <section className="mt-10"><h2 className="text-2xl font-bold text-black">Promosyon Bloknot Hakkında Sık Sorulan Sorular</h2><div className="mt-5 space-y-4">{faqItems.map(x=><div key={x.question} className="rounded-2xl border border-gray-200 p-5 text-gray-600"><h3 className="font-semibold text-black">{x.question}</h3><p className="mt-2 text-sm leading-6">{x.answer}</p></div>)}</div></section>
      <section aria-labelledby="bloknot-rehberi-baslik" className="mt-10 rounded-3xl border border-gray-200 !bg-white p-6">
        <h2 id="bloknot-rehberi-baslik" className="text-xl font-bold !text-black">Bloknot ve Küp Bloknot Seçimini Planlayın</h2>
        <p className="mt-3 text-sm leading-7 !text-gray-700">Cilt, kutu, yaprak ve ölçü bilgilerini karşılaştırın; kapak ve iç sayfa tasarımını ayrı değerlendirerek baskı kapsamını netleştirin.</p>
        <Link href="/rehber/promosyon-bloknot-kup-bloknot-secim-ve-baski-rehberi" className="group relative mt-4 flex min-h-56 flex-col justify-end overflow-hidden rounded-2xl bg-black p-5 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"><Image src="/guides/promosyon-bloknot-kup-bloknot-secim-ve-baski-rehberi.jpg" alt="" fill unoptimized loading="lazy" sizes="(max-width: 767px) 100vw, 50vw" className="object-cover transition-transform duration-300 group-hover:scale-105" /><span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/20" /><div className="relative z-10"><h3 className="text-lg font-bold leading-6 text-white">Bloknot ve Küp Bloknot Seçim Rehberini İncele <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"middle",flexShrink:0}}><path d="M4 12h16m-7-7 7 7-7 7" /></svg></h3><p className="mt-2 text-sm leading-6 text-white/90">Bloknot ve küp bloknotları kullanım, cilt, yaprak, kutu ve baskı kapsamıyla karşılaştırın. İç sayfa ile kapak tasarımını ayrı planlayıp üretim onayını netleştirin.</p><span className="mt-4 inline-block text-sm font-semibold text-white">İncele <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"middle",flexShrink:0}}><path d="M5 19 19 5M5 5h14v14" /></svg></span></div></Link>
      </section>
 </div></div>;
}
