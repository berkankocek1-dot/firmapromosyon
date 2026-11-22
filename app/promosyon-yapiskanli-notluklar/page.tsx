import FpCategoryCatalog from "../_components/FpCategoryCatalog";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { visibleProducts } from "@/data/productVisibility";
import { sortProductsByCode } from "@/data/productSorting";


const SITE_URL = "https://www.firmapromosyon.com";

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const CATEGORY = "Yapışkanlı Notluklar";
const PAGE_URL = `${SITE_URL}/promosyon-yapiskanli-notluklar`;

const PAGE_TITLE = "Promosyon Yapışkanlı Notluk Modelleri | Logo Baskılı";
const PAGE_DESCRIPTION = "Logo baskılı kraft kapaklı ve spiralli yapışkanlı notlukları ölçü, kağıt ve içerikleriyle karşılaştırın. Toptan kurumsal sipariş için teklif alın.";
const faqItems = [
  {
    "question": "Yapışkanlı notluk ile spiralli defterli notluk arasındaki fark nedir?",
    "answer": "Bazı modeller kısa hatırlatma notlarına, bazıları defter ile yapışkanlı notluğu birlikte kullanmaya yöneliktir. Örneğin GD-150 için 150 çizgili sayfa ve yapışkanlı notluk; GD-170 için 100 yaprak ve yapışkanlı notluk belirtilir. İç defter sayısını yapışkanlı not kağıdı adedi olarak değerlendirmeyin."
  },
  {
    "question": "Notluklarla birlikte kalem veriliyor mu?",
    "answer": "GD-130, GD-160, GD-180 ve GD-200 ürün bilgilerinde kalem aksesuar olarak belirtilir ve standart içeriğe dahil değildir. Kalem tutucu bulunması da kalemin dahil olduğu anlamına gelmez. Diğer modellerin teslim kapsamını ayrıca teyit edin."
  },
  {
    "question": "Notluk sayfa ve yaprak sayıları nasıl karşılaştırılır?",
    "answer": "GD-150 için 150 sayfa, GD-170 için 100 yaprak, GD-180 için 120 sayfa belirtilir. GD-220 kağıt bilgisi 80 gr, 250’li; GD-240 için 80 gr, 25’li olarak verilir. Sayfa, yaprak ve ayrı not bloklarının adetlerini aynı kabul etmeyin; hangi bölüme ait olduklarını sipariş öncesinde teyit edin."
  },
  {
    "question": "Notluklara hangi logo baskıları yapılır?",
    "answer": "GD-130, GD-160, GD-220 ve GD-240 için serigrafi ve dijital; GD-150, GD-170 ve GD-200 için UV ve serigrafi; GD-180 için serigrafi belirtilir. GD-190 ve GD-250 yöntem ve yeri teklifle netleşir. Kapak, iç kağıt ve varsa ek parçaların baskı kapsamını ayrı belirtin."
  },
  {
    "question": "Kraft kapak bütün ürünün geri dönüşümlü olduğunu gösterir mi?",
    "answer": "Kraft kapak ifadesi tek başına bütün ürünün geri dönüşümlü olduğunu veya bir çevre sertifikası taşıdığını göstermez. GD-190 ve GD-250 geri dönüşümlü notluk olarak; GD-170 kağıdı geri dönüşüm kağıdı olarak belirtilir. Belirli bir malzeme veya belge talebiniz varsa model bazında teyit edin."
  },
  {
    "question": "Yapışkanlı notluk fiyatına baskı ve KDV dahil mi?",
    "answer": "Fiyat gösterilen ürün kartlarında tutar baskı hariçtir; KDV ayrıca belirtilir. Model, logo alanı, yöntem, adet ve varsa ek kalem veya paketlemeye göre güncel teklif isteyin. Fiyatı bulunmayan modeller için teklif alın."
  },
  {
    "question": "Toplu yapışkanlı notluk siparişinde minimum adet ve teslim süresi nedir?",
    "answer": "Minimum adet ve teslim süresi seçilen model, renk stoku, miktar ve logo onayına göre teklif aşamasında netleştirilir. GD-130 için belirtilen 40 adet koli bilgisi minimum sipariş koşulu değildir. Ürün kodu, adet, logo, teslimat adresi ve etkinlik tarihinizi paylaşın."
  }
];

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: "FirmaPromosyon",
    locale: "tr_TR",
    type: "website",
    images: [{url:"https://www.firmapromosyon.com/api/kategori-paylasim/promosyon-yapiskanli-notluklar?v=2",width:1200,height:630,type:"image/png",alt:"FirmaPromosyon kategori modelleri"}],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [{url:"https://www.firmapromosyon.com/api/kategori-paylasim/promosyon-yapiskanli-notluklar?v=2",width:1200,height:630,type:"image/png",alt:"FirmaPromosyon kategori modelleri"}],
  },
};

export default function Page() {
  const list = sortProductsByCode(visibleProducts.filter((p) => p.category === CATEGORY));

  const itemListElement = list.map((p, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    url: `${SITE_URL}/urunler/${p.slug}`,
    name: p.title,
  }));

  return (
    <div className="bg-white text-gray-900"><div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Ana Sayfa",
              item: `${SITE_URL}/`,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Ürünler",
              item: `${SITE_URL}/urunler`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "Promosyon Yapışkanlı Notluklar",
              item: PAGE_URL,
            },
          ],
        }}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Promosyon Yapışkanlı Notluklar",
          url: PAGE_URL,
          description: PAGE_DESCRIPTION,
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: list.length,
            itemListElement,
          },
        }}
      />

      {list.length > 0 && (
        <JsonLd data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqItems.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }} />
      )}

      <section className="rounded-2xl bg-gray-50 px-6 py-8 text-black md:px-8 md:py-10 border border-gray-200">
        <nav className="mb-6 text-sm text-gray-600">
          <Link href="/" className="hover:text-black hover:underline">
            Ana Sayfa
          </Link>
          <span className="px-2">/</span>
          <Link href="/urunler" className="hover:text-black hover:underline">
            Ürünler
          </Link>
          <span className="px-2">/</span>
          <span className="font-semibold text-black">
            Promosyon Yapışkanlı Notluklar
          </span>
        </nav>

        <header><div className="mt-4 grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_280px]"><div>
          <h1 className="text-[26px] font-extrabold leading-tight text-black sm:text-[32px]">
            Promosyon Yapışkanlı Notluklar
          </h1>

          <p className="mt-3 max-w-3xl text-base leading-7 text-gray-600">
            Kraft kapaklı, spiralli ve defterle birlikte sunulan yapışkanlı
            notlukları ölçü ve içeriklerine göre karşılaştırın. Logo
            uygulaması ve kurumsal toplu sipariş için güncel teklif alın.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/kurumsal-teklif-al"
              className="inline-flex min-h-11 items-center rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-gray-800"
            >
              Kurumsal Teklif Al
            </Link>

            <Link
              href="#promosyon-yapiskanli-notluklar-modelleri"
              className="rounded-full border border-gray-200 px-5 py-3 text-sm font-semibold text-black transition hover:bg-white"
            >Modelleri İncele</Link>
          </div>
        </div>{list[0] && <div className="relative hidden h-52 w-full lg:block"><Image src="/category-heroes/clean/promosyon-renkli-yapiskanli-notluk-gd-130-v2-clean.webp" alt={list[0].title} fill unoptimized sizes="280px" className="object-contain mix-blend-multiply" /></div>}</div></header>
      </section>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">

        <Link href="/promosyon-geri-donusumlu-urunler" className="text-sm font-semibold text-gray-900 hover:underline">Geri Dönüşümlü Ürünleri İncele <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"middle",flexShrink:0}}><path d="M4 12h16m-7-7 7 7-7 7" /></svg></Link>
      </div>

      <FpCategoryCatalog anchorId="promosyon-yapiskanli-notluklar-modelleri" showPrices={true} products={list.map(p => ({id:p.id,slug:p.slug,title:p.title,image:p.image,category:p.category,shortDesc:p.shortDesc,price:p.price,priceNote:"Fiyatlar baskı hariçtir. Avantajlı fiyat için WhatsApp’tan yazın."}))} />

      {list.length === 0 && (
        <p className="mt-10 text-center text-gray-600">
          Bu kategoride henüz ürün yok.
        </p>
      )}

      {list.length > 0 && (
        <div className="mt-14 rounded-2xl bg-gray-50 px-6 py-8 text-black md:px-8 md:py-10 border border-gray-200">
          <section className="max-w-4xl space-y-5 leading-7 text-gray-600">
            <h2 className="text-2xl font-bold text-black">Logo Baskılı Yapışkanlı Notluk Nasıl Seçilir?</h2>
            <p>
              Kısa hatırlatma notları, dosya işaretleme veya toplantı notlarını
              bir arada tutmak için farklı notluk düzenleri seçilebilir.
              Model karşılaştırmasında dış ölçü, iç defter, yapışkanlı not
              bölümleri ve varsa kalem tutucuyu ayrı kontrol edin.
            </p>
            <p>
              Ürün ölçüsü not kağıdının veya logo alanının ölçüsü değildir.
              Defter sayfası ile yapışkanlı not adedini de aynı kapsamda
              değerlendirmeyin. İhtiyacınız olan bölüm ve kağıt miktarını
              ürün koduyla birlikte teyit edin.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-bold text-black">Yapışkanlı Notluk Modellerini Karşılaştırın</h2>
            <div className="mt-5 overflow-x-auto rounded-2xl border border-gray-200">
              <table className="w-full min-w-[640px] text-left text-sm text-gray-600">
                <caption className="sr-only">Notlukların belirtilen dış ölçüleri ve kağıt veya içerik bilgileri</caption>
                <thead className="bg-white text-black">
                  <tr>
                    <th scope="col" className="px-4 py-3">Model</th>
                    <th scope="col" className="px-4 py-3">Ürün ölçüsü</th>
                    <th scope="col" className="px-4 py-3">Belirtilen içerik / özellik</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {[
                    ["GD-130", "17,5 x 12 x 1,5 cm", "Sert kraft kapak; 70’li not kağıdı"],
                    ["GD-150", "10 x 15 cm", "Spiral; 150 çizgili sayfa; 70 gr krem kağıt; yapışkanlı notluk"],
                    ["GD-160", "8,5 x 14 cm", "Spiral; kraft kapak; 70 gr çizgili kağıt; 70’li not kağıdı"],
                    ["GD-170", "12,5 x 20,5 cm", "Spiral; 100 yaprak 80 gr ivory geri dönüşüm kağıdı; yapışkanlı notluk"],
                    ["GD-180", "10,5 x 14,7 cm", "Kraft kapak; 120 çizgili sayfa; 70 gr krem kağıt"],
                    ["GD-190", "9 x 14 cm", "Geri dönüşümlü notluk; renkli yapışkanlı not kağıdı"],
                    ["GD-200", "10,7 x 14 cm", "Kraft kapak; kalem tutucu; yapışkanlı notluk"],
                    ["GD-220", "7,8 x 8 x 2,5 cm", "Sert kraft kapak; 80 gr, 250’li kağıt"],
                    ["GD-240", "5,6 x 21 cm", "Kraft kapak; 80 gr, 25’li kağıt"],
                    ["GD-250", "13 x 6,5 cm", "Geri dönüşümlü notluk"],
                  ].map(([model, size, detail]) => (
                    <tr key={model}>
                      <th scope="row" className="px-4 py-4 font-semibold text-black">{model}</th>
                      <td className="px-4 py-4">{size}</td>
                      <td className="px-4 py-4">{detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 max-w-4xl text-sm leading-6 text-gray-600">
              Sayfa, yaprak ve not kağıdı ifadeleri ürünlerde farklı
              kullanılır. Verilen adedin hangi bloğa ait olduğunu ve
              yapışkanlı bölümlerin ayrı adetlerini sipariş öncesinde teyit edin.
            </p>
          </section>

          <section className="mt-12 max-w-4xl space-y-5 leading-7 text-gray-600">
            <h2 className="text-2xl font-bold text-black">Defterli Modeller ve Kalem Kapsamı</h2>
            <p>
              GD-150 ve GD-170, defterle yapışkanlı notluğu birlikte sunar.
              GD-160 spiralli ve çizgili not defteri olarak listelenir.
              Daha uzun toplantı notları için iç defter düzenini; kısa
              hatırlatmalar için yapışkanlı not bölümlerini karşılaştırın.
            </p>
            <p>
              GD-130, GD-160, GD-180 ve GD-200 ürün bilgilerinde kalem
              aksesuardır ve standart içeriğe dahil değildir. GD-200’de
              kalem tutucu bulunması kalemin dahil olduğunu göstermez.
              Diğer modellerde de görseldeki kalem ve ek parçaların kapsamını teyit edin.
            </p>
            <p>
              Ayrı kalem siparişi için{" "}
              <Link href="/promosyon-kalem" className="font-semibold text-black underline underline-offset-4">kalem modellerini</Link>,{" "}
              daha geniş not alma seçenekleri için{" "}
              <Link href="/promosyon-defter" className="font-semibold text-black underline underline-offset-4">tarihsiz defterleri</Link>{" "}
              inceleyebilirsiniz. Ek ürünleri teklif kapsamına ayrıca ekletin.
            </p>
          </section>

          <section className="mt-12 max-w-4xl space-y-5 leading-7 text-gray-600">
            <h2 className="text-2xl font-bold text-black">Kraft Kapak ve Geri Dönüşümlü Ürün Bilgisi</h2>
            <p>
              Kraft kapak, tek başına ürünün tamamının geri dönüşümlü olduğunu
              veya belirli bir çevre sertifikası taşıdığını göstermez.
              GD-190 ve GD-250 geri dönüşümlü notluk olarak belirtilir;
              GD-170 için geri dönüşüm kağıdı bilgisi yer alır.
            </p>
            <p>
              Malzeme oranı, sertifika veya belirli bir tedarik şartı
              arıyorsanız talebinizi model koduyla paylaşın. Renk,
              kapak ve kağıt seçeneklerini ayrı ayrı teyit edin.
              Diğer seçenekler için{" "}
              <Link href="/promosyon-geri-donusumlu-urunler" className="font-semibold text-black underline underline-offset-4">geri dönüşümlü ürünler</Link>{" "}
              kategorisini de karşılaştırabilirsiniz.
            </p>
          </section>

          <section className="mt-12 max-w-4xl space-y-5 leading-7 text-gray-600">
            <h2 className="text-2xl font-bold text-black">Notluklara Logo Baskısı</h2>
            <p>
              GD-130, GD-160, GD-220 ve GD-240 için serigrafi ve dijital;
              GD-150, GD-170 ve GD-200 için UV ve serigrafi;
              GD-180 için serigrafi belirtilir. GD-190 ve GD-250’de
              yöntem ve yer teklif aşamasında netleştirilir.
            </p>
            <p>
              Kapak baskısı ile iç not kağıtlarına baskı farklı taleplerdir.
              Logo uygulanacak yüzeyi, alanı, renkleri ve varsa ek yazıları
              belirtin. Ürünün dış ölçüsünü logo alanı olarak kullanmayın.
              Logonuzu mümkünse vektörel PDF, AI, EPS veya SVG olarak paylaşın.
            </p>
            <p>
              Tasarımda kapağın açılışını, spiral veya tutucu gibi parçaları
              dikkate alın. Uygulama uygunluğunu ve küçük yazıların gerçek
              boyutta okunabilirliğini sipariş öncesinde teyit edin.
            </p>
          </section>

          <section className="mt-12 max-w-4xl space-y-5 leading-7 text-gray-600">
            <h2 className="text-2xl font-bold text-black">Yapışkanlı Notluk Fiyatlarını Karşılaştırırken</h2>
            <p>
              Fiyat gösterilen ürün kartlarında tutar baskı hariçtir; KDV
              ayrıca belirtilir. Fiyatı bulunmayan modeller için güncel
              teklif isteyin. Karşılaştırmayı aynı model, adet ve baskı kapsamıyla yapın.
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Dış ölçü, kapak, kağıt gramajı ve cilt.</li>
              <li>Defter sayfası veya yaprağı ile yapışkanlı not bölümlerinin kapsamı.</li>
              <li>Logo yöntemi, uygulanacak yüzey ve renkler.</li>
              <li>Ek kalem, ambalaj, sevkiyat ve KDV.</li>
            </ul>
            <p>
              GD-130 için verilen 40 adet koli bilgisi minimum sipariş
              koşulu değildir. Minimum miktar ve teslim süresi model,
              stok, adet ve tasarım onayına göre netleştirilir.
            </p>
          </section>

          <section className="mt-12 max-w-4xl">
            <h2 className="text-2xl font-bold text-black">Toplu Notluk Sipariş Adımları</h2>
            <ol className="mt-5 list-decimal space-y-3 pl-5 leading-7 text-gray-600">
              <li>Model kodunu, adedi ve renk tercihini paylaşın.</li>
              <li>Kağıt ve not bölümlerini, kalem ve aksesuar kapsamını teyit edin.</li>
              <li>Logo dosyanızı, uygulama yapılacak yüzeyi ve renkleri belirtin.</li>
              <li>Paketleme talebini, teslimat adresini ve etkinlik tarihini bildirin.</li>
              <li>Stok, tasarım yerleşimi, toplam tutar ve teslim süresini netleştirin.</li>
            </ol>
            <Link href="/kurumsal-teklif-al" className="inline-flex min-h-11 items-center rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-gray-800">
              Yapışkanlı Notluk İçin Teklif Al
            </Link>
          </section>

          <section className="mt-12 max-w-4xl">
            <h2 className="text-2xl font-bold text-black">Yapışkanlı Notluklar Hakkında Sık Sorulan Sorular</h2>
            <div className="mt-6 space-y-4">
              {faqItems.map((item) => (
                <div key={item.question} className="rounded-2xl border border-gray-200 bg-white p-5">
                  <h3 className="text-lg font-semibold text-black">{item.question}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-600">{item.answer}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    <section className="mt-12 rounded-2xl bg-white p-6 text-black" aria-label="Spiralli notluk modelleri"><h2 className="text-xl font-bold !text-black">Promosyon Spiralli Notluk Modelleri</h2><p className="mt-2 text-sm leading-6 !text-gray-700">Spiralli notluk ve not defterlerini ölçü, sayfa ve yapışkanlı not içeriğiyle karşılaştırın.</p><Link href="/promosyon-spiralli-notluk" className="mt-3 inline-flex font-semibold !text-black underline">Spiralli Notluk Modellerini İncele <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"middle",flexShrink:0}}><path d="M4 12h16m-7-7 7 7-7 7" /></svg></Link></section>
      <section aria-labelledby="yapiskanli-notluk-rehberi-baslik" className="mt-10 rounded-3xl border border-gray-200 !bg-white p-6">
        <h2 id="yapiskanli-notluk-rehberi-baslik" className="text-xl font-bold !text-black">Not Bölümlerini ve Baskı Kapsamını Planlayın</h2>
        <p className="mt-3 text-sm leading-7 !text-gray-700">Not bloğu, ayraç ve varsa defter bölümünü ayrı değerlendirin; kağıt miktarıyla kapak ve iç kağıt uygulamasını netleştirin.</p>
        <Link href="/rehber/promosyon-yapiskanli-notluk-secim-ve-baski-rehberi" className="group relative mt-4 flex min-h-56 flex-col justify-end overflow-hidden rounded-2xl bg-black p-5 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"><Image src="/guides/promosyon-yapiskanli-notluk-secim-ve-baski-rehberi.jpg" alt="" fill unoptimized loading="lazy" sizes="(max-width: 767px) 100vw, 50vw" className="object-cover transition-transform duration-300 group-hover:scale-105" /><span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/20" /><div className="relative z-10"><h3 className="text-lg font-bold leading-6 text-white">Yapışkanlı Notluk Seçim ve Baskı Rehberini İncele <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"middle",flexShrink:0}}><path d="M4 12h16m-7-7 7 7-7 7" /></svg></h3><p className="mt-2 text-sm leading-6 text-white/90">Yapışkanlı notlukları not bloğu, ayraç, kapak ve ölçüleriyle değerlendirin. Defter sayfalarını ayrı okuyup kapak ve iç kağıt baskısı kapsamını netleştirin.</p><span className="mt-4 inline-block text-sm font-semibold text-white">İncele <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"middle",flexShrink:0}}><path d="M5 19 19 5M5 5h14v14" /></svg></span></div></Link>
      </section>
    </div></div>
  );
}
