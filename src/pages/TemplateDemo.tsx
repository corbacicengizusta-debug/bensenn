import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft } from 'lucide-react';
import { allProducts, type TemplateProduct } from '../data/templates';

function getTemplateHighlights(templateType: TemplateProduct['templateType']) {
  const common = ['Hızlı açılan demo sayfası', 'Mobil uyumlu tasarım', 'SEO uyumlu içerik'];

  const typeHighlights: Record<TemplateProduct['templateType'], string[]> = {
    dating: ['Arama motoru optimizasyonlu arkadaşlık sitesi', 'Profil ve eşleştirme demo akışı', 'Güvenilir kullanıcı deneyimi'],
    letgo: ['Hızlı ilan yükleme', 'Konum bazlı arama ve kategori filtreleri', 'Modern ikinci el pazar yeri tasarımı'],
    sahibinden: ['Detay sayfası ve filtreleme', 'Emlak ve araç ilanlarını tek demoda gösterir', 'Profesyonel listeleme altyapısı'],
    generic: ['Kurumsal tanıtım sayfası', 'SEO uyumlu başlık ve içerik', 'Hızlı açılan web sitesi demo'],
    mobile_ecommerce: ['Ürün vitrini ve mobil ödeme ekranı', 'Sepet adımı demosu', 'Kolay satın alma akışı'],
    mobile_fitness: ['Antrenman programı sayfası', 'Günlük hedef kartları', 'Sağlık takip arayüzü'],
    mobile_appointment: ['Randevu saati seçimi', 'Hızlı rezervasyon ekranı', 'Bildirim destekli kullanım'],
    mobile_delivery: ['Canlı kurye takip ekranı', 'Teslimat durumu kartları', 'Adrese göre teslimat akışı'],
    mobile_realestate: ['Harita listeleme ve detay sayfası', 'Emlak arama deneyimi', 'Müşteri iletişim formu'],
    mobile_dating: ['Profil kaydırma ve eşleşme ekranı', 'Mesajlaşma arayüzü', 'Konum bazlı eşleştirme'],
    mobile_transport: ['Araç talep etme ekranı', 'Canlı takip ve tahmini varış', 'Mobil transfer akışı'],
    mobile_service: ['Teknik servis takibi', 'Müşteri işlem yönetimi', 'Hizmet talep formu'],
    mobile_travel: ['Tur planlama ekranı', 'Rezervasyon akışı', 'Gezi rehberi arayüzü'],
    integration: ['Üçüncü parti entegrasyon görünümü', 'Sipariş ve stok senkronizasyonu', 'Çoklu kanal yönetimi'],
  };

  return [...common, ...typeHighlights[templateType]];
}

export default function TemplateDemo() {
  const { slug } = useParams<{ slug: string }>();
  const product = allProducts.find((item) => item.slug === slug);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-6 py-24">
        <div className="max-w-xl rounded-[2rem] border border-slate-200 bg-white p-10 shadow-xl text-center">
          <h1 className="text-3xl font-bold mb-4 text-slate-900">Demo bulunamadı</h1>
          <p className="text-slate-600 mb-6">Aradığınız demo şu anda mevcut değil. Lütfen ana sayfaya dönerek başka bir şablon seçin.</p>
          <Link to="/" className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition">
            <ArrowLeft size={16} /> Ana Sayfaya Dön
          </Link>
        </div>
      </div>
    );
  }

  const highlights = getTemplateHighlights(product.templateType);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <Helmet>
        <title>{`${product.title} – Demo Sayfası`}</title>
        <meta name="description" content={product.description} />
        <meta name="keywords" content={product.keywords} />
        <meta property="og:title" content={`${product.title} – Demo Sayfası`} />
        <meta property="og:description" content={product.description} />
        <meta property="og:image" content={product.image} />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <section className="relative overflow-hidden bg-gradient-to-b from-blue-700 via-slate-900 to-slate-950 py-24">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_left,_rgba(96,165,250,0.4),_transparent_40%)]" />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-10 px-6 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <div className="max-w-3xl text-white">
            <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-sky-200">Canlı Demo</span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">{product.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">{product.description}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm text-slate-100">{product.category}</span>
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm text-slate-100">{product.price}</span>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
                <ArrowLeft size={16} /> Ana Sayfaya Dön
              </Link>
            </div>
          </div>
          <div className="w-full max-w-xl overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-2xl backdrop-blur-xl">
            <img src={product.image} alt={product.title} className="h-[420px] w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.8fr] lg:items-start">
          <div className="space-y-8">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900">Demo Özellikleri</h2>
              <p className="mt-4 text-slate-600">Bu demo, seçtiğiniz sektöre özel işleyiş ve kullanıcı arayüzü içerir.</p>
              <ul className="mt-6 space-y-4">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-slate-700">
                    <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-blue-500 text-white">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900">Neden Bu Demo?</h2>
              <p className="mt-4 text-slate-600">Bu sayfa, demo kartlarından seçtiğiniz ürün için başlık, açıklama ve örnek görsel üzerinden gerçek bir ön izleme sunar.</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-50 p-4">
                  <p className="font-semibold text-slate-900">Hızlı Kurulum</p>
                  <p className="mt-2 text-sm text-slate-600">Demo içeriği hızlı bir şekilde gösterilir, ön izleme kolaylığı sağlar.</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-4">
                  <p className="font-semibold text-slate-900">SEO Uyumlu Başlık</p>
                  <p className="mt-2 text-sm text-slate-600">Her demo sayfası arama motorlarına uygun başlık ve açıklama içerir.</p>
                </div>
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900">Şablon Detayları</h3>
              <dl className="mt-6 space-y-4 text-sm text-slate-600">
                <div className="flex justify-between gap-4">
                  <dt className="font-medium text-slate-900">Kategori</dt>
                  <dd>{product.category}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-medium text-slate-900">Fiyat</dt>
                  <dd>{product.price}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-medium text-slate-900">Şablon Tipi</dt>
                  <dd>{product.templateType.replace(/mobile_/, 'Mobil ').replace('integration', 'Entegrasyon')}</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900">Hemen İncele</h3>
              <p className="mt-4 text-slate-600">Demo sayfası üzerinde gezinerek tasarım ve başlık uyumunu hızlıca görebilirsiniz.</p>
              <Link
                to="/"
                className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition"
              >
                Tüm Demo Şablonlara Geri Dön
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
