import { Code2, Instagram, Twitter, Facebook, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer itemScope itemType="https://schema.org/Organization" className="bg-slate-900 border-t border-slate-800 pt-16 pb-8">
      <meta itemProp="name" content="itemTR.com" />
      <meta itemProp="url" content="https://itemtr.com" />
      <meta itemProp="description" content="Profesyonel web sitesi tasarımı, mobil uygulama geliştirme ve dijital pazarlama alanında İzmir merkezli güvenilir rehberiniz." />
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6 group">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-blue-600 text-white transition-colors">
                <Code2 size={24} />
              </div>
              <span className="font-bold text-2xl tracking-tight text-white">
                item<span className="text-blue-500">TR.com</span>
              </span>
            </Link>
            <p className="text-slate-400 max-w-sm text-sm leading-relaxed mb-6">
              Profesyonel web sitesi tasarımı, mobil uygulama geliştirme ve dijital pazarlama alanında İzmir merkezli güvenilir rehberiniz.
            </p>
            <div className="flex items-center gap-4 text-slate-400">
              <a href="https://instagram.com/caglarozbunar" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-pink-600 hover:text-white transition-all duration-300">
                <Instagram size={20} />
              </a>
              <a href="https://twitter.com/caglarozbunar" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-blue-400 hover:text-white transition-all duration-300">
                <Twitter size={20} />
              </a>
              <a href="https://facebook.com/caglarozbunar" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-blue-700 hover:text-white transition-all duration-300">
                <Facebook size={20} />
              </a>
              <a href="https://linkedin.com/in/caglarozbunar" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300">
                <Linkedin size={20} />
              </a>
            </div>
            <link itemProp="sameAs" href="https://instagram.com/caglarozbunar" />
            <link itemProp="sameAs" href="https://twitter.com/caglarozbunar" />
            <link itemProp="sameAs" href="https://facebook.com/caglarozbunar" />
            <link itemProp="sameAs" href="https://linkedin.com/in/caglarozbunar" />
          </div>
          
          <div>
            <h4 className="font-semibold mb-6 text-white text-sm tracking-wider uppercase">Hizmetlerimiz</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><Link to="/referanslar" className="hover:text-blue-400 transition-colors duration-300">Referanslarımız</Link></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors duration-300">Kurumsal Web Tasarım</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors duration-300">Mobil Uygulama</a></li>
              <li><a href="#marketplace" className="hover:text-blue-400 transition-colors duration-300">Avantajlı Paketler</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-6 text-white text-sm tracking-wider uppercase">Kurumsal</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="https://itemtr.com/blog/index.html" className="hover:text-blue-400 transition-colors duration-300">Blog</a></li>
              <li><Link to="/iletisim" className="hover:text-blue-400 transition-colors duration-300">İletişim</Link></li>
              <li><Link to="/hukuki/gizlilik-politikasi" className="hover:text-blue-400 transition-colors duration-300">Gizlilik Politikası</Link></li>
              <li><Link to="/hukuki/sartlar" className="hover:text-blue-400 transition-colors duration-300">Şartlar ve Koşullar</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-slate-800 text-slate-500 text-xs">
          <p>© {new Date().getFullYear()} itemTR.com Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  );
}
