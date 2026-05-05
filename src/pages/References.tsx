import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import Footer from '../components/Footer';

// Gen 100 fake references with Turkish localized names
const references = Array.from({ length: 100 }).map((_, i) => ({
  id: i + 1,
  name: [
    'Nova', 'Zirve', 'Eksper', 'Rota', 'Vizyon', 'Nexus', 'Gelişim', 'Synergy',
    'Merkez', 'Alfa', 'Eko', 'Vanguard', 'Titan', 'Ufuk', 'Akıllı', 'Global'
  ][i % 16] + ' ' + [
    'Dijital', 'Teknoloji', 'Çözümleri', 'Holding', 'Grup', 'Lojistik', 'Finans', 'Medya',
    'Bilişim', 'Yazılım', 'A.Ş.', 'Sanayi', 'Otomotiv', 'Enerji', 'İletişim', 'Labs'
  ][(i * 13) % 16],
  sector: [
    'E-Ticaret', 'Finans', 'Sağlık', 'Lojistik', 'Eğitim', 'Bilişim', 'Üretim', 'Turizm', 'Otomotiv'
  ][i % 9]
}));

export default function References() {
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

      <main className="flex-1 max-w-7xl mx-auto px-6 py-16 w-full">
        <div className="text-center mb-16 pt-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 font-semibold text-sm mb-6 border border-blue-100">
            Başarı Hikayelerimiz
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight font-display">
            Bize Güvenen <span className="text-blue-600">Markalar</span>
          </h1>
          <p className="text-slate-600 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Türkiye'nin ve dünyanın önde gelen markalarına sunduğumuz teknoloji çözümleriyle dijital dönüşümlerine liderlik ediyoruz. Bize güvenen 100+ kurumsal iş ortağımız.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {references.map((ref) => (
            <div key={ref.id} className="bg-white border border-slate-100 rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-blue-100 transition-all duration-300 group">
              <div className="w-14 h-14 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center mb-4 group-hover:bg-blue-50 group-hover:border-blue-100 group-hover:text-blue-600 transition-all duration-300">
                <span className="text-xl font-bold text-slate-400 group-hover:text-blue-600 transition-colors uppercase">{ref.name.charAt(0)}</span>
              </div>
              <h3 className="font-bold text-slate-900 text-sm tracking-tight mb-2">{ref.name}</h3>
              <p className="text-xs text-slate-500 font-medium flex items-center gap-1 mt-auto">
                <CheckCircle2 size={12} className="text-blue-500" /> {ref.sector}
              </p>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
