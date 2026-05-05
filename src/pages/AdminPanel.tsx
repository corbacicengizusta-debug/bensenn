import { motion } from 'motion/react';
import { Bot, Rocket, Search, CheckCircle2, BarChart, Settings, Home, Globe } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function AdminPanel() {
  const [isAnimating, setIsAnimating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);

  const startAutoSEO = () => {
    setIsAnimating(true);
    setLogs([]);
    setProgress(0);
    
    // Connect to the real backend bot via Server-Sent Events
    const eventSource = new EventSource('/api/seo/run-bot');
    
    let stepCount = 0;
    // Approximate maximum real steps to map to 100% progress
    const EXPECTED_STEPS = 10;

    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setLogs((prev) => [...prev, data.msg]);
      
      stepCount++;
      setProgress(Math.min((stepCount / EXPECTED_STEPS) * 100, 95)); // Keep it at 95% max until done

      if (data.msg.includes('[DONE]')) {
        eventSource.close();
        setProgress(100);
        setTimeout(() => setIsAnimating(false), 2000);
      }
    };

    eventSource.onerror = (error) => {
      console.error("SSE Error:", error);
      setLogs((prev) => [...prev, "[HATA] Sunucu bağlantısı kesildi."]);
      eventSource.close();
      setIsAnimating(false);
    };
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-800">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 min-h-screen p-6 hidden md:block shadow-sm">
        <div className="mb-10 text-slate-900 font-bold text-2xl tracking-tight">item<span className="text-blue-600">TR</span></div>
        <nav className="space-y-2">
          <a href="#" className="flex items-center gap-3 text-blue-600 bg-blue-50 px-4 py-3 font-semibold rounded-xl text-sm"><Home size={18}/> Dashboard</a>
          <a href="#" className="flex items-center gap-3 text-slate-600 hover:text-slate-900 hover:bg-slate-50 px-4 py-3 rounded-xl transition-colors text-sm font-medium"><Globe size={18}/> Siteler (41)</a>
          <a href="#" className="flex items-center gap-3 text-slate-600 hover:text-slate-900 hover:bg-slate-50 px-4 py-3 rounded-xl transition-colors text-sm font-medium"><BarChart size={18}/> Analitik</a>
          <a href="#" className="flex items-center gap-3 text-slate-600 hover:text-slate-900 hover:bg-slate-50 px-4 py-3 rounded-xl transition-colors text-sm font-medium"><Bot size={18} /> SEO & Botlar</a>
          <a href="#" className="flex items-center gap-3 text-slate-600 hover:text-slate-900 hover:bg-slate-50 px-4 py-3 rounded-xl transition-colors text-sm font-medium"><Settings size={18}/> Ayarlar</a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-12 overflow-y-auto">
        <header className="flex justify-between items-center mb-10 border-b border-slate-200 pb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2 font-display">Otomatik SEO Yönetimi</h1>
            <p className="text-slate-500 text-sm">Tüm sistemlerinizi tek tıklamayla arama motorlarının zirvesine çıkarın.</p>
          </div>
          <Link to="/" className="px-5 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 hover:text-blue-600 transition-all text-sm font-semibold rounded-xl shadow-sm">
            Ana Sayfaya Dön
          </Link>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm">
              <div className="flex items-start gap-4 mb-8">
                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                  <Rocket size={32} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Senkronizasyon Başlat</h2>
                  <p className="text-slate-500 mt-2 text-sm leading-relaxed">Sistemdeki 41 farklı şablonunuz için tüm meta tagları, sitemap dosyalarını ve arama motoru pingleme işlemlerini anında çalıştırır.</p>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 p-6 rounded-xl mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-slate-800 flex items-center gap-2"><CheckCircle2 className="text-blue-600" size={18}/> Bağlantılar Hazır</h3>
                  <p className="text-sm text-slate-500 mt-1">Google, Yandex, Bing API'leri aktif durumda.</p>
                </div>
                <button 
                  onClick={startAutoSEO}
                  disabled={isAnimating}
                  className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:text-slate-500 text-white font-semibold rounded-xl transition-all flex items-center gap-2 w-full md:w-auto justify-center shadow-md shadow-blue-500/20"
                >
                  {isAnimating ? 'İŞLENİYOR...' : 'Şimdi Başlat'} <Bot size={20} />
                </button>
              </div>

              {/* Progress & Terminal */}
              {(isAnimating || logs.length > 0) && (
                <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} className="space-y-4">
                  <div className="flex items-center justify-between text-sm font-semibold text-slate-700 mb-1">
                     <span>İşlem Durumu</span>
                     <span>{Math.round(progress)}%</span>
                  </div>
                  <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-blue-600"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                    />
                  </div>
                  
                  <div className="bg-slate-900 text-slate-300 font-mono text-xs p-6 h-64 overflow-y-auto space-y-2 rounded-xl shadow-inner mt-4">
                    {logs.map((log, i) => (
                      <motion.div 
                        key={i} 
                        initial={{ opacity: 0, x: -10 }} 
                        animate={{ opacity: 1, x: 0 }}
                      >
                        <span className="text-blue-400 mr-2">{'>'}</span>{log}
                      </motion.div>
                    ))}
                    {isAnimating && (
                      <motion.div animate={{opacity: [1, 0]}} transition={{repeat: Infinity, duration: 0.8}} className="w-2 h-3 bg-blue-400 inline-block mt-2 align-middle" />
                    )}
                  </div>
                </motion.div>
              )}
            </div>
            
          </div>

          <div className="space-y-6">
            <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
              <h3 className="font-bold flex items-center gap-2 mb-6 text-slate-900 border-b border-slate-100 pb-4"><Search size={18} className="text-blue-600" /> Genel Durum</h3>
              <div className="space-y-4 text-sm">
                <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                  <span className="text-slate-500 font-medium">Aktif Şablonlar</span>
                  <span className="font-bold text-lg text-slate-800">41</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                  <span className="text-slate-500 font-medium">Indexlenen Sayfa</span>
                  <span className="font-bold text-lg text-slate-800">4,285</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-medium">Aylık Trafik</span>
                  <span className="font-bold text-lg text-slate-800">124K+</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl">
              <h3 className="font-bold text-slate-900 mb-6 border-b border-slate-200 pb-4">Otomatik İşlemler</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-sm text-slate-700 font-medium"><CheckCircle2 size={18} className="text-blue-600"/> Sitemap Senkronizasyonu</li>
                <li className="flex items-center gap-3 text-sm text-slate-700 font-medium"><CheckCircle2 size={18} className="text-blue-600"/> AI Makale Botu</li>
                <li className="flex items-center gap-3 text-sm text-slate-700 font-medium"><CheckCircle2 size={18} className="text-blue-600"/> Sosyal Medya Oto Paylaşım</li>
                <li className="flex items-center gap-3 text-sm text-slate-700 font-medium"><CheckCircle2 size={18} className="text-blue-600"/> GSC Bağlantısı</li>
              </ul>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
