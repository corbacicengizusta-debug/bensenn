import { motion } from 'motion/react';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-white">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-50" />
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-blue-100 blur-3xl opacity-60" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-blue-50 blur-3xl opacity-60" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div className="flex flex-col items-start max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 font-semibold text-sm mb-6 border border-blue-100"
            >
              <Sparkles size={16} />
              <span>İzmir Dijital Reklam Ajansı & Yazılım</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6 text-slate-900 font-display"
            >
              İzmir Web Site  <br className="hidden md:block" />
              <span className="text-blue-600">Yaptırma Merkezi</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed max-w-xl"
            >
              İzmir web tasarım ve Google Ads reklam yönetimi alanında uzman ekibimizle markanızı büyütüyoruz. Kurumsal ve SEO uyumlu web siteleri ile sektörünüzde fark yaratın.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-10"
            >
              <a href="#services" className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/30">
                Projeye Başlayalım
                <ArrowRight size={18} />
              </a>
              <a href="https://wa.me/905306640535" target="_blank" rel="noreferrer" className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-lg font-semibold flex items-center justify-center hover:bg-slate-50 transition-colors shadow-sm">
                Fiyat Teklifi Al
              </a>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="flex flex-wrap items-center gap-4 text-sm text-slate-500 font-medium"
            >
              <span className="flex items-center gap-1.5"><CheckCircle2 className="text-green-500" size={18} /> Kurumsal Web Tasarım</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="text-green-500" size={18} /> SEO Uyumlu</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="text-green-500" size={18} /> Google Reklamları</span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="absolute inset-0 bg-blue-600 rounded-2xl transform translate-x-4 translate-y-4 opacity-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
              alt="İzmir Web Tasarım Ajansı" 
              className="rounded-2xl shadow-2xl relative z-10 w-full object-cover h-[600px]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
