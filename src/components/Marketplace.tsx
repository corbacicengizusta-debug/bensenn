import { motion } from 'motion/react';
import { ExternalLink, ShoppingCart, Smartphone, Globe, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { allProducts } from '../data/templates';

const webProducts = allProducts.filter((product) =>
  ['dating', 'letgo', 'sahibinden', 'generic', 'corporate', 'service', 'food'].includes(product.templateType)
);
const mobileProducts = allProducts.filter((product) => product.templateType.startsWith('mobile_'));
const integrationProducts = allProducts.filter((product) => product.templateType === 'integration');

export default function Marketplace() {
  const [activeTab, setActiveTab] = useState<'web' | 'mobile' | 'integration'>('web');
  const [currentPage, setCurrentPage] = useState(1);

  const products = activeTab === 'web' ? webProducts : activeTab === 'mobile' ? mobileProducts : integrationProducts;
  const pageSize = 10;
  const pageCount = Math.max(1, Math.ceil(products.length / pageSize));
  const currentProducts = products.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleTabChange = (tab: 'web' | 'mobile' | 'integration') => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  return (
    <section id="marketplace" className="py-24 relative bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 font-semibold text-sm mb-6 border border-blue-100"
          >
            Hazır Demo Şablonları
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 tracking-tight"
          >
            Sektöre Özel <span className="text-blue-600">Demo Şablonlar</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 text-lg md:text-xl leading-relaxed"
          >
            Her bir demo için ilgili sektör görselleri, SEO uyumlu başlıklar ve hızlı demo sayfaları hazırlandı.
          </motion.p>
        </div>

        <div className="flex justify-center mb-12">
          <div className="inline-flex items-center p-1.5 bg-slate-100 rounded-full overflow-hidden">
            <button
              onClick={() => handleTabChange('web')}
              className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition ${
                activeTab === 'web' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Globe size={16} /> Web Şablonları
            </button>
            <button
              onClick={() => handleTabChange('mobile')}
              className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition ${
                activeTab === 'mobile' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Smartphone size={16} /> Mobil Uygulamalar
            </button>
            <button
              onClick={() => handleTabChange('integration')}
              className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition ${
                activeTab === 'integration' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Zap size={16} /> Entegrasyonlar
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {currentProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm transition hover:shadow-xl"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex flex-col h-full">
                <span className="inline-flex items-center justify-center rounded-full bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 mb-4">
                  {product.category}
                </span>
                <h3 className="text-xl font-bold text-slate-900 mb-3 leading-tight">{product.title}</h3>
                <p className="text-slate-600 text-sm mb-6 flex-grow">{product.description}</p>
                <div className="flex items-center justify-between gap-3">
                  <Link
                    to={`/${product.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition"
                  >
                    <ExternalLink size={16} /> Demoyu Gör
                  </Link>
                  <span className="text-lg font-bold text-slate-900">{product.price}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {pageCount > 1 && (
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {Array.from({ length: pageCount }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`min-w-[44px] rounded-full px-4 py-2 text-sm font-semibold transition ${
                  currentPage === page ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
                aria-label={`Sayfa ${page}`}
              >
                {page}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
