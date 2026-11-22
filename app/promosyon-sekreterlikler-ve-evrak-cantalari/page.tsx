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

const CATEGORY = "Sekreterlikler ve Evrak Çantaları";
const PAGE_URL = `${SITE_URL}/promosyon-sekreterlikler-ve-evrak-cantalari`;
const PAGE_TITLE = "Promosyon Sekreterlik ve Evrak Çantaları | Logo Baskılı";
const PAGE_DESCRIPTION =
  "Logo baskılı sekreterlik ve evrak çantalarını ölçü, iç blok ve bölmeleriyle karşılaştırın. Toplantı ve kurumsal toplu sipariş için teklif alın.";

const faqItems = [
  {
    "question": "Promosyon sekreterlik ve evrak çantası minimum kaç adet sipariş edilir?",
    "answer": "Minimum adet seçilen model, stok ve logo uygulamasına göre teyit edilir. Ürün kodunu, rengi ve istediğiniz miktarı paylaşarak baskılı veya baskısız sipariş koşullarını öğrenebilirsiniz."
  },
  {
    "question": "Sekreterlik modellerinin tamamı A4 belgeye uygun mudur?",
    "answer": "Hayır, aynı boyutta oldukları varsayılmamalıdır. Dış kapak ölçüsü, iç blok ve varsa belge bölmesi ayrı değerlendirilir. Örneğin SB-130 modelinde kapak 15 x 21 cm, iç blok 13 x 20 cm olarak belirtilir. Taşınacak dosya veya belgenin ölçüsünü sipariş öncesinde paylaşın."
  },
  {
    "question": "Tablet bölmesi bulunan sekreterliğe her tablet sığar mı?",
    "answer": "Hayır. SB-120 modelinde evrak-tablet bölmesi belirtilir; ancak uyum cihazın ve varsa kılıfın ölçüsüne bağlıdır. Tabletin en, boy ve kalınlığını paylaşarak uygunluğu teyit edin. Bölme bulunmasını korumalı bilgisayar çantası özelliği olarak değerlendirmeyin."
  },
  {
    "question": "Termo deri veya suni deri kapak gerçek deri midir?",
    "answer": "Suni deri gerçek deri değildir; termo deri ifadesi de tek başına gerçek deri olduğu anlamına gelmez. Belirli bir malzeme talebiniz varsa modelin teknik açıklamasını kontrol edin ve teklif aşamasında ayrıca teyit edin."
  },
  {
    "question": "Sekreterliğe ve evrak çantasına hangi logo uygulamaları yapılır?",
    "answer": "Yöntem seçilen modele göre değişir. SB-100 ve SB-110 için gofre ve UV; EÇ-100 için sıcak baskı belirtilir. SB-130 ürün bilgisinde farklı uygulama seçenekleri yer alır. Diğer modellerin yöntemini, logo alanını ve bedelini teklif aşamasında teyit edin."
  },
  {
    "question": "Ürün fiyatlarına baskı ve KDV dahil mi?",
    "answer": "Fiyat gösterilen ürün kartlarında tutar baskı hariçtir; KDV ayrıca belirtilir. Logo yöntemi, uygulama alanı, adet ve varsa ek paketleme teklif aşamasında netleştirilir. Fiyatı bulunmayan modeller için güncel teklif isteyebilirsiniz."
  },
  {
    "question": "Toplu sekreterlik ve evrak çantası siparişi ne kadar sürede hazırlanır?",
    "answer": "Stok, renk dağılımı, adet, logo onayı, baskı ve paketleme talepleri süreyi etkiler. Etkinlik tarihinizi ve teslimat adresini paylaşın; ürün içeriğini, logo yerleşimini, toplam bedeli ve net teslim süresini sipariş öncesinde teyit edin."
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
    images: [{url:"https://www.firmapromosyon.com/api/kategori-paylasim/promosyon-sekreterlikler-ve-evrak-cantalari?v=2",width:1200,height:630,type:"image/png",alt:"FirmaPromosyon kategori modelleri"}],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [{url:"https://www.firmapromosyon.com/api/kategori-paylasim/promosyon-sekreterlikler-ve-evrak-cantalari?v=2",width:1200,height:630,type:"image/png",alt:"FirmaPromosyon kategori modelleri"}],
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
              name: "Promosyon Sekreterlikler ve Evrak Çantaları",
              item: PAGE_URL,
            },
          ],
        }}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Promosyon Sekreterlikler ve Evrak Çantaları",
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
            Promosyon Sekreterlikler ve Evrak Çantaları
          </span>
        </nav>

        <header><div className="mt-4 grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_280px]"><div>
          <h1 className="text-[26px] font-extrabold leading-tight text-black sm:text-[32px]">
            Promosyon Sekreterlikler ve Evrak Çantaları
          </h1>

          <p className="mt-3 max-w-3xl text-base leading-7 text-gray-600">
            Toplantı, saha ziyareti ve ofis kullanımı için sekreterlik ve evrak
            çantası modellerini inceleyin. Kapak ölçüsünü, iç bloğu ve bölmeleri
            karşılaştırarak logo baskılı toplu siparişiniz için teklif alın.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/kurumsal-teklif-al"
              className="inline-flex min-h-11 items-center rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-gray-800"
            >
              Kurumsal Teklif Al
            </Link>

            <Link
              href="#promosyon-sekreterlikler-ve-evrak-cantalari-modelleri"
              className="rounded-full border border-gray-200 px-5 py-3 text-sm font-semibold text-black transition hover:bg-white"
            >Modelleri İncele</Link>
          </div>
        </div>{list[0] && <div className="relative hidden h-52 w-full lg:block"><Image src={list[0].image} alt={list[0].title} fill unoptimized sizes="280px" className="object-contain mix-blend-multiply" /></div>}</div></header>
      </section>



      <FpCategoryCatalog anchorId="promosyon-sekreterlikler-ve-evrak-cantalari-modelleri" showPrices={true} products={list.map(p => ({id:p.id,slug:p.slug,title:p.title,image:p.image,category:p.category,shortDesc:p.shortDesc,price:p.price,priceNote:"Fiyatlar baskı hariçtir. Avantajlı fiyat için WhatsApp’tan yazın."}))} />

      {list.length === 0 && (
        <p className="mt-10 text-center text-gray-600">
          Bu kategoride henüz ürün yok.
        </p>
      )}

      {list.length > 0 && (
        <div className="mt-14 rounded-2xl bg-gray-50 px-6 py-8 text-black md:px-8 md:py-10 border border-gray-200">
          <section className="max-w-4xl space-y-5 text-gray-600">
            <h2 className="text-2xl font-bold text-black">Sekreterlik mi Evrak Çantası mı?</h2>
            <p>
              Toplantıda not almak, planlayıcı kullanmak veya belgeleri bir arada
              taşımak farklı ihtiyaçlardır. Sekreterlik seçiminde iç blok ve
              kullanım alanı; evrak çantasında ise taşıma biçimi, ölçü ve iç
              yerleşim ön plana çıkar. Seçimi ürünün görünümü kadar taşınacak
              içerik ve çalışma alışkanlığına göre yapın.
            </p>
            <p>
              Kategorideki modeller aynı ölçü ve bölmelere sahip değildir.
              Hesap makinesi, planlayıcı, kalem tutucu ve ambalaj gibi ayrıntıları
              ürün bazında kontrol edin; görseldeki aksesuarların tamamının
              standart içeriğe dahil olduğunu varsaymayın.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-bold text-black">Sekreterlik ve Evrak Çantası Modellerini Karşılaştırın</h2>
            <div className="mt-5 overflow-x-auto rounded-2xl border border-gray-200">
              <table className="w-full min-w-[640px] text-left text-sm text-gray-600">
                <caption className="sr-only">Model grupları, ürün bilgilerindeki özellikler ve sipariş öncesi kontrol noktaları</caption>
                <thead className="bg-white text-black">
                  <tr>
                    <th scope="col" className="px-4 py-3">Model</th>
                    <th scope="col" className="px-4 py-3">Belirtilen özellikler</th>
                    <th scope="col" className="px-4 py-3">Kontrol edin</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {[
                    ["SB-100 / SB-110", "Termo deri kapak, planlayıcı ve kalem tutucu", "Dış ölçü, iç yerleşim ve renk stoku"],
                    ["SB-120", "A4 toplantı bloknotu, hesap makinesi ve evrak-tablet bölmesi", "Cihaz/kılıf ölçüsü, bölme uyumu ve ürün içeriği"],
                    ["SB-130", "15 x 21 cm kapak, 13 x 20 cm iç blok, suni deri", "İç blok düzeni, sayfa adedi ve uygulama alanı"],
                    ["EÇ-100", "27 x 33 x 10 cm, saplı ve kapaklı evrak çantası", "Dosya yerleşimi, kapanış ve baskı alanı"],
                  ].map(([model, features, detail]) => (
                    <tr key={model}>
                      <th scope="row" className="px-4 py-4 font-semibold text-black">{model}</th>
                      <td className="px-4 py-4">{features}</td>
                      <td className="px-4 py-4">{detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-12 max-w-4xl space-y-5 text-gray-600">
            <h2 className="text-2xl font-bold text-black">Dış Ölçü, İç Blok ve Belge Bölmesini Ayırın</h2>
            <p>
              Kapak ölçüsü yazı alanının veya belge bölmesinin ölçüsü değildir.
              Çıktı, dosya ya da klasör taşınacaksa bunların en, boy ve
              kalınlığını paylaşın. Dıştan yeterli görünen bir modelin iç
              yerleşimi farklı olabilir.
            </p>
            <p>
              SB-120 için belirtilen A4 formatı, bütün sekreterliklerin aynı
              boyutta olduğu anlamına gelmez. Tablet bölmesi bulunan üründe de
              uyum cihaz ve kılıf ölçülerine bağlıdır; bu bölmeyi kendiliğinden
              korumalı tablet veya bilgisayar çantası olarak değerlendirmeyin.
            </p>
            <p>
              Planlayıcı veya iç blokta tarihli düzen arıyorsanız varsa takvim
              yılını ve sayfa yapısını ayrıca teyit edin. Daha sade not alma için{" "}
              <Link href="/promosyon-defter" className="font-semibold text-black underline underline-offset-4">defter</Link>,{" "}
              farklı iç düzenler için{" "}
              <Link href="/promosyon-organizerler" className="font-semibold text-black underline underline-offset-4">organizer</Link>{" "}
              seçeneklerini de karşılaştırabilirsiniz.
            </p>
          </section>

          <section className="mt-12 max-w-4xl space-y-5 text-gray-600">
            <h2 className="text-2xl font-bold text-black">Kapak Malzemesi ve Logo Uygulaması</h2>
            <p>
              Termo deri veya suni deri ifadelerinden gerçek deri sonucu
              çıkarmayın. Malzeme ve yüzey bilgisi seçilen ürüne ait açıklamadan
              kontrol edilmelidir. Dikiş, kapak kıvrımı ve diğer parçalar
              kullanılabilir logo alanını etkileyebilir.
            </p>
            <p>
              SB-100 ve SB-110 için gofre ile UV, EÇ-100 için sıcak baskı;
              SB-130 için sıcak, UV, serigrafi ve lazer seçenekleri belirtilir.
              Bunlar bütün kategoriye ortak uygulamalar değildir. SB-120 gibi
              yöntemi teklifle netleşen modellerde uygunluk ve alan ayrıca teyit edilir.
            </p>
            <p>
              Logoyu mümkünse vektörel PDF, AI, EPS veya SVG olarak paylaşın.
              Uygulama konumunu, ölçüsünü ve renk beklentisini belirtin. Ürünün
              büyük olması logo alanının da aynı oranda büyük olduğu anlamına
              gelmez; gerçek baskı ölçüsünde okunabilirliği değerlendirin.
            </p>
          </section>

          <section className="mt-12 max-w-4xl space-y-5 text-gray-600">
            <h2 className="text-2xl font-bold text-black">Sekreterlik ve Evrak Çantası Fiyatlarını Karşılaştırırken</h2>
            <p>
              Fiyat gösterilen ürün kartlarında tutar baskı hariçtir; KDV
              ayrıca belirtilir. Fiyatı bulunmayan modeller için güncel teklif
              isteyin. Karşılaştırmayı aynı ürün kodu, adet ve logo kapsamıyla yapın.
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Kapak veya gövde malzemesi, dış ölçü ve kapanış.</li>
              <li>İç blok, planlayıcı, hesap makinesi ve üründe belirtilen bölmeler.</li>
              <li>Logo yöntemi, uygulama alanı, renk ve adet.</li>
              <li>Dahil ambalaj ve varsa ek paketleme, sevkiyat ve KDV.</li>
            </ul>
            <p>
              Karton kılıf ile karton kutu aynı sunum biçimi değildir. Hediye
              olarak dağıtılacaksa ambalajın standart içeriğe dahil olup olmadığını
              ve ayrı paketleme talebinizi teklif aşamasında netleştirin.
            </p>
          </section>

          <section className="mt-12 max-w-4xl">
            <h2 className="text-2xl font-bold text-black">Toplu Sipariş İçin Gerekli Bilgiler</h2>
            <ol className="mt-5 list-decimal space-y-3 pl-5 leading-7 text-gray-600">
              <li>Ürün kodunu, rengi ve istediğiniz adedi belirtin.</li>
              <li>Belge, dosya veya cihaz taşınacaksa ölçü ve yerleşim ihtiyacını paylaşın.</li>
              <li>Logo dosyanızı, uygulama konumunu ve varsa ek yazıları ekleyin.</li>
              <li>Ambalaj, teslimat adresi ve etkinlik tarihi taleplerini bildirin.</li>
              <li>Ürün içeriği, stok, tasarım yerleşimi, toplam bedel ve termini teyit edin.</li>
            </ol>
            <p className="mt-5 leading-7 text-gray-600">
              Toplantı paketini{" "}
              <Link href="/promosyon-kalem" className="font-semibold text-black underline underline-offset-4">kalem</Link>{" "}
              veya{" "}
              <Link href="/promosyon-kalem-setleri" className="font-semibold text-black underline underline-offset-4">kalem setleriyle</Link>{" "}
              tamamlayabilirsiniz. Kalem tutucusu bulunması kalemin ürüne
              dahil olduğunu göstermez; birlikte sipariş edilecek parçaları ayrıca belirtin.
            </p>
            <Link href="/kurumsal-teklif-al" className="inline-flex min-h-11 items-center rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-gray-800">
              Sekreterlik ve Evrak Çantası İçin Teklif Al
            </Link>
          </section>

          <section className="mt-12 max-w-4xl">
            <h2 className="text-2xl font-bold text-black">Sekreterlik ve Evrak Çantası Hakkında Sık Sorulan Sorular</h2>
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
      <section aria-labelledby="sekreterlik-evrak-rehberi-baslik" className="mt-10 rounded-3xl border border-gray-200 !bg-white p-6">
        <h2 id="sekreterlik-evrak-rehberi-baslik" className="text-xl font-bold !text-black">Belge Yerleşimini ve Taşıma İhtiyacını Planlayın</h2>
        <p className="mt-3 text-sm leading-7 !text-gray-700">Sekreterlik ve evrak çantasını belge boyutu, iç blok, bölmeler ve kapanışla karşılaştırın; logo ve toplantı paketi kapsamını netleştirin.</p>
        <Link href="/rehber/promosyon-sekreterlik-evrak-cantasi-secim-rehberi" className="group relative mt-4 flex min-h-56 flex-col justify-end overflow-hidden rounded-2xl bg-black p-5 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"><Image src="/guides/promosyon-sekreterlik-evrak-cantasi-secim-rehberi.jpg" alt="" fill unoptimized loading="lazy" sizes="(max-width: 767px) 100vw, 50vw" className="object-cover transition-transform duration-300 group-hover:scale-105" /><span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/20" /><div className="relative z-10"><h3 className="text-lg font-bold leading-6 text-white">Sekreterlik ve Evrak Çantası Seçim Rehberini İncele <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"middle",flexShrink:0}}><path d="M4 12h16m-7-7 7 7-7 7" /></svg></h3><p className="mt-2 text-sm leading-6 text-white/90">Sekreterlik ve evrak çantasını belge boyutu, iç blok, bölmeler ve kapanışla karşılaştırın. Taşıma, logo yerleşimi ve toplantı paketi kapsamını planlayın.</p><span className="mt-4 inline-block text-sm font-semibold text-white">İncele <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"middle",flexShrink:0}}><path d="M5 19 19 5M5 5h14v14" /></svg></span></div></Link>
      </section>
    </div></div>
  );
}
