import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Footer from '../components/Footer';

const pages = {
  'gizlilik-politikasi': {
    title: 'GİZLİLİK POLİTİKASI',
    content: `
      ## 1. VERİ TOPLAMA
      Sitemizi ziyaret ettiğinizde çerezler aracılığıyla istatistiksel veriler toplayabiliriz. Form doldurduğunuzda bize sağladığınız isim, soyisim, e-posta gibi bilgiler tarafımızca saklanır.
      
      ## 2. VERİ KULLANIMI
      Topladığımız bilgiler, size daha iyi hizmet sunabilmek ve projeleriniz hakkında sizinle iletişim kurabilmek için kullanılır.
      
      ## 3. ÜÇÜNCÜ TARAFLARLA PAYLAŞIM
      Kişisel verileriniz yasal zorunluluklar dışında kesinlikle üçüncü taraflarla paylaşılmaz.
      
      ## 4. DEĞİŞİKLİKLER
      Gizlilik politikamız üzerinde zaman zaman değişiklikler yapabiliriz. Güncel politikayı her zaman bu sayfadan takip edebilirsiniz.
    `
  },
  'sartlar': {
    title: 'ŞARTLAR VE KOŞULLAR',
    content: `
      ## 1. HİZMET KAPSAMI
      ItemTR, özel yazılım, hazır şablon satışı ve sistem entegrasyonu hizmetleri sunmaktadır.
      
      ## 2. TESLİMAT
      Satın alınan dijital ürünler ve kurumsal web projesi dosyaları, anlaşma ve fatura detaylarına istinaden dijital ortamda (e-posta & sunucu üzerinden) teslim edilir.
      
      ## 3. İADE POLİTİKASI
      Dijital olarak çoğaltılabilir nitelikteki ürünlerin ve şablonların iadesi yapılamamaktadır.
      
      ## 4. SORUMLULUK REDDİ
      Sitemizde yer alan hizmetlerin kesintisiz çalışacağı garanti edilmez ancak tüm teknik ekibimiz yüksek uptime (kullanılabilirlik) sağlamak için çalışır.
    `
  }
};

export default function Legal() {
  const { slug } = useParams<{ slug: string }>();
  // @ts-ignore
  const page = pages[slug || ''] || { title: '404 BULUNAMADI', content: 'Aradığınız sayfa bulunamadı.' };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <header className="bg-white border-b border-slate-200 p-6 flex items-center justify-between sticky top-0 z-50 shadow-sm">
        <Link to="/" className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-semibold transition-colors text-sm">
          <ArrowLeft size={18} /> Ana Sayfaya Dön
        </Link>
        <span className="font-bold text-2xl tracking-tight text-slate-900">
          item<span className="text-blue-600">TR.com</span>
        </span>
      </header>

      <main className="flex-1 max-w-4xl mx-auto px-6 py-16 w-full">
        <div className="bg-white border border-slate-100 rounded-3xl p-8 md:p-12 shadow-sm">
          <h1 className="text-3xl font-bold text-slate-900 mb-8 pb-4 border-b border-slate-100 font-display">{page.title}</h1>
          <div className="prose prose-slate max-w-none">
            {page.content.split('\n').map((paragraph, idx) => {
              const trimmed = paragraph.trim();
              if (!trimmed) return null;
              if (trimmed.startsWith('##')) {
                return <h2 key={idx} className="text-xl font-bold text-slate-800 mt-8 mb-4">{trimmed}</h2>;
              }
              return <p key={idx} className="text-slate-600 leading-relaxed mb-4">{trimmed}</p>;
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
