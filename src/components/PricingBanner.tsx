import { motion } from 'motion/react';
import { Smartphone, Code2 } from 'lucide-react';

export default function PricingBanner() {
  return (
    <section className="py-12 md:py-16 bg-blue-600 relative overflow-hidden">
      {/* Arka plan dekorasyonları */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] opacity-10" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white font-display tracking-tight mb-3 text-shadow-sm">
            Projelerinizi Hayata Geçirme Zamanı
          </h2>
          <p className="text-blue-100 text-lg">
            Şeffaf ve ulaşılabilir fiyatlarla yüksek kaliteli dijital çözümler
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 w-full max-w-5xl">
           <motion.div 
             initial={{ opacity: 0, x: -20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/20 flex flex-col sm:flex-row items-center sm:items-center justify-between shadow-xl shadow-black/10 hover:-translate-y-1 transition-transform duration-300 gap-6"
           >
               <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
                  <div className="w-16 h-16 bg-white text-blue-600 rounded-2xl flex items-center justify-center shrink-0 shadow-inner">
                     <Smartphone size={32} strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold font-display tracking-tight text-white mb-1">Mobil Uygulama</h3>
                    <p className="text-blue-100 text-sm md:text-base font-medium">Özel iOS & Android Geliştirme</p>
                  </div>
               </div>
               <div className="text-center sm:text-right shrink-0 bg-blue-700/50 sm:bg-transparent rounded-xl p-4 sm:p-0 w-full sm:w-auto">
                 <div className="text-3xl md:text-4xl font-bold text-white flex items-center justify-center sm:justify-end gap-1">
                   20.000<span className="text-2xl">₺</span>
                 </div>
                 <div className="text-blue-200 text-xs font-semibold uppercase tracking-widest mt-1">+ KDV'den başlayan</div>
               </div>
           </motion.div>

           <motion.div 
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/20 flex flex-col sm:flex-row items-center sm:items-center justify-between shadow-xl shadow-black/10 hover:-translate-y-1 transition-transform duration-300 gap-6"
           >
               <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
                  <div className="w-16 h-16 bg-white text-blue-600 rounded-2xl flex items-center justify-center shrink-0 shadow-inner">
                     <Code2 size={32} strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold font-display tracking-tight text-white mb-1">Özel Web Kodlama</h3>
                    <p className="text-blue-100 text-sm md:text-base font-medium">Özgün Tasarım & Altyapı</p>
                  </div>
               </div>
               <div className="text-center sm:text-right shrink-0 bg-blue-700/50 sm:bg-transparent rounded-xl p-4 sm:p-0 w-full sm:w-auto">
                 <div className="text-3xl md:text-4xl font-bold text-white flex items-center justify-center sm:justify-end gap-1">
                   20.000<span className="text-2xl">₺</span>
                 </div>
                 <div className="text-blue-200 text-xs font-semibold uppercase tracking-widest mt-1">+ KDV'den başlayan</div>
               </div>
           </motion.div>
        </div>
      </div>
    </section>
  );
}
