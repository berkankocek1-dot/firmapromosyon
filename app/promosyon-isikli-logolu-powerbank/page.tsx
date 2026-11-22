import FpCategoryCatalog from "../_components/FpCategoryCatalog";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { visibleProducts } from "@/data/productVisibility";
import { sortProductsByCode } from "@/data/productSorting";
import { isLightUpPowerbank } from "@/data/powerbankSubcategories";

const CATEGORY = "Powerbank";
const SITE_URL = "https://www.firmapromosyon.com";
const PAGE_URL = `${SITE_URL}/promosyon-isikli-logolu-powerbank`;
const description = "Işıklı logolu promosyon powerbank modellerini karşılaştırın. LED logo alanı, kapasite ve şarj özelliklerini inceleyerek toplu kurumsal sipariş için teklif alın.";
const faqItems = [{"question": "Işıklı logo ile LED şarj göstergesi aynı mı?", "answer": "Hayır. Şarj göstergesi batarya durumunu gösterir; ışıklı logo alanı ise markalama içindir. Yalnız LED ekranı veya feneri bulunan ürünler ışıklı logo grubuna dahil edilmez."}, {"question": "Hangi kapasiteler bulunuyor?", "answer": "Bu grupta PB-360 organizer 6.500 mAh, PB-100 8.000 mAh; diğer listelenen modeller 10.000 mAh olarak tanımlanır. Kapasite ve şarj gücü ayrı değerlendirilmelidir."}, {"question": "Işıklı logo renkli UV baskıyla aynı mı?", "answer": "Hayır. Işıklı markalama ile yüzeye renkli baskı farklı uygulamalardır. Ürün ve logoya uygun yöntem, ışık rengi ve kullanılabilir alan model bazında netleştirilmelidir."}, {"question": "Bütün ışıklı logolu modeller MagSafe uyumlu mu?", "answer": "Hayır. Işıklı logo bir markalama özelliğidir. Manyetik ve kablosuz şarj desteği ayrıca kontrol edilmelidir; tüm modellerde ortak kabul edilmez."}, {"question": "Kart fiyatlarına ışıklı logo uygulaması dahil mi?", "answer": "Fiyat gösterilen kartlarda ürün bedeli baskı hariç TL + KDV olarak sunulur. Işıklı logo alanının bulunması, tasarım ve uygulama bedelinin dahil olduğu anlamına gelmez. Adet ve logonuzla toplam teklif isteyin."}];
export const metadata: Metadata = {
twitter:{card:"summary_large_image",images:[{url:"https://www.firmapromosyon.com/api/kategori-paylasim/promosyon-isikli-logolu-powerbank?v=2",width:1200,height:630,type:"image/png",alt:"FirmaPromosyon kategori modelleri"}]},

 title: "Promosyon Işıklı Logolu Powerbank Modelleri ve Fiyatları", description,
 alternates: { canonical: PAGE_URL },
 openGraph: {images: [{url:"https://www.firmapromosyon.com/api/kategori-paylasim/promosyon-isikli-logolu-powerbank?v=2",width:1200,height:630,type:"image/png",alt:"FirmaPromosyon kategori modelleri"}],  title: "Logo Baskılı Işıklı Logolu Powerbank Modelleri", description, url: PAGE_URL, type: "website", locale: "tr_TR", siteName: "FirmaPromosyon" },
};
function JsonLd({data}: {data: Record<string, unknown>}) {
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(data).replace(/</g, "\\u003c")}} />;
}
export default function Page() {
 const list = sortProductsByCode(visibleProducts.filter(p => p.category === CATEGORY && isLightUpPowerbank(p)));
 return <div className="bg-white text-gray-900"><div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
  <JsonLd data={{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[
   {"@type":"ListItem",position:1,name:"Ana Sayfa",item:`${SITE_URL}/`},
   {"@type":"ListItem",position:2,name:"Promosyon Powerbank",item:`${SITE_URL}/promosyon-powerbank`},
   {"@type":"ListItem",position:3,name:"Işıklı Logolu Powerbank",item:PAGE_URL},
  ]}} />
  <JsonLd data={{"@context":"https://schema.org","@type":"CollectionPage",name:"Promosyon Işıklı Logolu Powerbank",description,url:PAGE_URL,mainEntity:{"@type":"ItemList",numberOfItems:list.length,itemListElement:list.map((p,i)=>({"@type":"ListItem",position:i+1,name:p.title,url:`${SITE_URL}/urunler/${p.slug}`}))}}} />
  <JsonLd data={{"@context":"https://schema.org","@type":"FAQPage",mainEntity:faqItems.map(f=>({"@type":"Question",name:f.question,acceptedAnswer:{"@type":"Answer",text:f.answer}}))}} />
  <section className="mb-8 rounded-2xl bg-gray-50 px-6 py-6 text-black md:px-8 md:py-6 border border-gray-200">
   <nav aria-label="Sayfa yolu" className="mb-5 text-sm text-gray-600"><Link href="/" className="underline">Ana Sayfa</Link> / <Link href="/promosyon-powerbank" className="underline">Promosyon Powerbank</Link> / Işıklı Logolu Powerbank</nav><div className="mt-4 grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_280px]"><div>
   <h1 className="text-[26px] font-extrabold leading-tight text-black sm:text-[32px]">Logo Baskılı Promosyon Işıklı Logolu Powerbank Modelleri</h1>
   <p className="mt-3 max-w-3xl leading-7 text-gray-600">Işıklı logo veya Light-Up markalama özelliği belirtilen powerbankleri karşılaştırın. LED logo alanını, kapasiteyi ve şarj bağlantılarını inceleyerek markanıza özel toplu sipariş için teklif alın.</p>
   <div className="mt-5 flex flex-wrap gap-3"><Link href="/kurumsal-teklif-al" className="inline-flex min-h-11 items-center rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-gray-800">Toplu Sipariş İçin Teklif Al</Link><Link href="/promosyon-powerbank" className="rounded-full border border-gray-200 px-5 py-3 text-sm font-semibold text-black">Tüm Powerbank Modelleri</Link></div>
  </div>{list[0] && <div className="relative hidden h-52 w-full lg:block"><Image src="/category-heroes/clean/promosyon-powerbank-8000mah-pb-100-clean.webp" alt={list[0].title} fill unoptimized sizes="280px" className="object-contain mix-blend-multiply" /></div>}</div></section>

  <FpCategoryCatalog anchorId="promosyon-isikli-logolu-powerbank-modelleri" showPrices={true} products={list.map(p => ({id:p.id,slug:p.slug,title:p.title,image:p.image,category:p.category,shortDesc:p.shortDesc,price:p.price,priceNote:"Fiyatlar baskı hariçtir. Avantajlı fiyat için WhatsApp’tan yazın."}))} />
  <section className="mt-12 space-y-5 rounded-2xl bg-gray-50 px-6 py-8 text-gray-600 md:px-8 border border-gray-200">
   <h2 className="text-2xl font-bold text-black">Işıklı Logo Alanına Göre Powerbank Seçimi</h2>
   <p>Işıklı logolu powerbank seçerken yalnız ürünün ışık vermesine bakmayın. Marka uygulamasına ayrılmış alan ile batarya göstergesi veya LED fener farklı işlevlerdir. Bu grupta başlık veya kısa ürün bilgisinde ışıklı logo, ışıklı markalama ya da Light-Up logo özelliği belirtilen modeller yer alır.</p>
   <div className="overflow-x-auto"><table className="w-full min-w-[480px] text-left text-sm"><caption className="sr-only">Işıklı logolu powerbanklerde özellik örnekleri</caption><thead><tr><th scope="col" className="p-3 text-black">Modeller</th><th scope="col" className="p-3 text-black">Belirtilen ayrıntı</th><th scope="col" className="p-3 text-black">Seçimde kontrol edin</th></tr></thead><tbody>{[
    ["PB-120, PB-160","Standlı tasarım","Stand yapısı ve logo konumu"],
    ["PB-100, PB-170, PB-320","MagSafe bilgisi","Telefon ve kılıf uyumu"],
    ["PB-240","22,5W hızlı şarj ve dahili kablolar","Kablo uçları ve çıkış özellikleri"],
    ["PB-360","6.500 mAh organizer","Organizer içeriği ve uygulama alanı"],
   ].map(([models,feature,detail])=><tr key={models} className="border-t border-gray-200"><th scope="row" className="p-3 font-semibold text-black">{models}</th><td className="p-3">{feature}</td><td className="p-3">{detail}</td></tr>)}</tbody></table></div>
   <h3 className="text-xl font-bold text-black">LED Logo ile Şarj Göstergesini Ayırın</h3>
   <p>Bir üründe LED ekran bulunması, logonun aydınlatılabildiğini göstermez. Işıklı markalama için üründe buna uygun alan ve yapı bulunmalıdır. PB-260 açıklamasında hem ışıklı logo alanı hem dijital batarya göstergesi belirtilir; bunlar ayrı özelliklerdir. Gösterge veya fener bilgisini markalama özelliği yerine kullanmayın.</p>
   <h3 className="text-xl font-bold text-black">Logo Çizgileri ve Uygulanabilir Ölçü</h3>
   <p>İnce çizgiler, küçük harfler ve uzun firma adları ışıklı alanda farklı görünebilir. Logonuzu mümkünse vektörel dosya olarak paylaşın; uygulanabilir ölçüyü ve ışık rengini seçtiğiniz model üzerinden teyit edin. Bütün ürünlerin aynı logo alanını, parlaklığı veya renk seçeneklerini sunduğunu varsaymayın.</p>
   <p>PB-130 Light-Up lazer kazıma logo teknolojisiyle tanımlanır. PB-140 ve PB-160 bilgilerinde UV baskı ve ışıklı markalama seçenekleri bulunur. Yüzeye renkli baskı ile aydınlatmalı markalama aynı işlem değildir. İstediğiniz görünümü belirtip tasarımın yerleşimini üretim öncesinde onaylayın.</p>
   <h3 className="text-xl font-bold text-black">Kapasite ve Şarj Özellikleri</h3>
   <p>PB-360 organizer 6.500 mAh, PB-100 8.000 mAh kapasiteyle tanımlanır. Bu listedeki diğer modeller 10.000 mAh olarak sunulur. Işıklı logo bulunması daha hızlı şarj veya belirli bir telefon doldurma sayısı anlamına gelmez. Kapasiteyi, cihaz bataryası ve kullanım koşullarıyla birlikte değerlendirin.</p>
   <p>Kablosuz şarj, MagSafe uyumluluğu ve dahili kablo desteği tüm ürünlerde ortak değildir. PB-120 ve PB-160 standlı; PB-240 dahili kablolu ve hızlı şarj bilgisiyle sunulur. Kablolu çıkış gücü ile kablosuz şarj gücünü ayırın. Belirli bir telefon veya saat için ürün seçiyorsanız uyumluluğu ayrıca sorun.</p>
   <h3 className="text-xl font-bold text-black">Organizer ile Taşınabilir Şarj Cihazı Arasında Seçim</h3>
   <p>PB-360, ışıklı logolu PU deri organizer olarak diğer gövde tiplerinden ayrılır. Hediye planında organizer işlevi, dış ölçü ve paket kapsamını birlikte inceleyin. Bir organizer modelindeki aksesuarların başka bir powerbankte de bulunduğunu kabul etmeyin. İçerik ve paketleme teklif sırasında açıklığa kavuşturulmalıdır.</p>
   <h3 className="text-xl font-bold text-black">Kurumsal Işıklı Logo Siparişi</h3>
   <p>Model kodunu, adet ve renk dağılımını, logo dosyasını ve hedef teslim tarihini paylaşın. Kartlarda fiyat bulunan tutarlar baskı hariç TL + KDV olarak gösterilir. Işıklı logo alanının üründe bulunması uygulama bedelinin dahil olduğu anlamına gelmez; tasarım ve markalamayı kapsayan toplam teklif isteyin.</p>
   <p>Güncel tedarik uygunluğu, logo onayı ve kutulama istekleri teslim planını etkiler. Manyetik şarj önceliğinizse <Link href="/promosyon-magsafe-powerbank" className="font-semibold text-black underline">MagSafe powerbank modellerini</Link>, bütün seçenekler için <Link href="/promosyon-powerbank" className="font-semibold text-black underline">ana powerbank kategorisini</Link> inceleyebilirsiniz.</p>
  </section>
  <section className="mt-10 rounded-2xl bg-gray-50 px-6 py-8 text-black border border-gray-200"><h2 className="text-2xl font-bold text-black">Işıklı Logolu Powerbank Hakkında Sık Sorulan Sorular</h2><div className="mt-6 space-y-5">{faqItems.map(f=><div key={f.question}><h3 className="text-lg font-semibold text-black">{f.question}</h3><p className="mt-2 text-sm leading-6 text-gray-600">{f.answer}</p></div>)}</div></section>
  <section aria-labelledby="powerbank-secim-rehberi-baslik" className="mt-10 rounded-3xl border border-gray-200 !bg-white p-6">
    <h2 id="powerbank-secim-rehberi-baslik" className="text-xl font-bold !text-black">Powerbank Seçimini Planlayın</h2>
    <p className="mt-3 text-sm leading-7 !text-gray-700">Kapasite, cihaz ve bağlantı uyumu, kablolu ve kablosuz şarj ile logo seçeneklerini birlikte değerlendirin.</p>
    <Link href="/rehber/promosyon-powerbank-secim-rehberi" className="group relative mt-4 flex min-h-56 flex-col justify-end overflow-hidden rounded-2xl bg-black p-5 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"><Image src="/guides/promosyon-powerbank-secim-rehberi.jpg" alt="" fill unoptimized loading="lazy" sizes="(max-width: 767px) 100vw, 50vw" className="object-cover transition-transform duration-300 group-hover:scale-105" /><span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/20" /><div className="relative z-10"><h3 className="text-lg font-bold leading-6 text-white">Powerbank Seçim Rehberini İncele <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"middle",flexShrink:0}}><path d="M4 12h16m-7-7 7 7-7 7" /></svg></h3><p className="mt-2 text-sm leading-6 text-white/90">Promosyon powerbank seçerken kapasite, kablolu ve kablosuz şarj, MagSafe uyumu, dahili kablo ve logo alanını karşılaştırın. Numune ve toplu sipariş kontrolünü planlayın.</p><span className="mt-4 inline-block text-sm font-semibold text-white">İncele <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"middle",flexShrink:0}}><path d="M5 19 19 5M5 5h14v14" /></svg></span></div></Link>
  </section>
 </div></div>;
}
