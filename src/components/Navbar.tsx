import { motion } from 'motion/react';
import { Menu, X, Code2, Phone, MessageCircle, Instagram, Twitter, Facebook } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Ana Sayfa', href: isHome ? '#' : '/' },
    { name: 'Hizmetler', href: isHome ? '#services' : '/#services' },
    { name: 'Hazır Şablonlar', href: isHome ? '#marketplace' : '/#marketplace' },
    { name: 'Referanslar', href: '/referanslar' },
    { name: 'Blog', href: 'https://itemtr.com/blog/index.html' },
    { name: 'İletişim', href: '/iletisim' }
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled || !isHome ? 'bg-white/90 backdrop-blur-md border-b border-slate-200 py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${scrolled || !isHome ? 'bg-blue-600 text-white' : 'bg-blue-600 text-white'}`}>
            <Code2 size={24} />
          </div>
          <span className={`font-bold text-2xl tracking-tight ${scrolled || !isHome ? 'text-slate-900' : 'text-slate-900'}`}>
            item<span className="text-blue-600">TR.com</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
          {navLinks.map((link) => (
            link.href.startsWith('#') || link.href.startsWith('/#') || link.name === 'Blog' ? 
            <a key={link.name} href={link.href} className="hover:text-blue-600 transition-colors">
              {link.name}
            </a>
            :
            <Link key={link.name} to={link.href} className="hover:text-blue-600 transition-colors">
              {link.name}
            </Link>
          ))}
          <div className="flex items-center gap-3 ml-4 border-l border-slate-200 pl-6">
            <div className="flex items-center gap-4 mr-4 text-slate-400">
              <a href="https://instagram.com/caglarozbunar" target="_blank" rel="noreferrer" className="hover:text-pink-600 transition-colors">
                <Instagram size={18} />
              </a>
              <a href="https://twitter.com/caglarozbunar" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition-colors">
                <Twitter size={18} />
              </a>
              <a href="https://facebook.com/caglarozbunar" target="_blank" rel="noreferrer" className="hover:text-blue-700 transition-colors">
                <Facebook size={18} />
              </a>
            </div>
            <a href="https://wa.me/905306640535" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors shadow-sm">
              <MessageCircle size={18} /> WhatsApp
            </a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button className={`md:hidden p-2 rounded-lg transition-colors ${scrolled || !isHome ? 'text-slate-900 hover:bg-slate-100' : 'text-slate-900 hover:bg-white/50'}`} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-white flex flex-col p-6 gap-4 border-b border-slate-200 md:hidden shadow-lg"
        >
          {navLinks.map((link) => (
            link.href.startsWith('#') || link.href.startsWith('/#') || link.name === 'Blog' ? 
            <a 
              key={link.name} 
              href={link.href} 
              className="text-lg font-semibold text-slate-700 hover:text-blue-600 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
            :
            <Link 
              key={link.name} 
              to={link.href} 
              className="text-lg font-semibold text-slate-700 hover:text-blue-600 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-slate-100">
            <div className="flex items-center justify-center gap-6 mb-2 text-slate-400">
              <a href="https://instagram.com/caglarozbunar" target="_blank" rel="noreferrer" className="hover:text-pink-600 transition-colors">
                <Instagram size={24} />
              </a>
              <a href="https://twitter.com/caglarozbunar" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition-colors">
                <Twitter size={24} />
              </a>
              <a href="https://facebook.com/caglarozbunar" target="_blank" rel="noreferrer" className="hover:text-blue-700 transition-colors">
                <Facebook size={24} />
              </a>
            </div>
            <a href="https://wa.me/905306640535" target="_blank" rel="noreferrer" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors shadow-sm">
              <MessageCircle size={20} /> WhatsApp Destek
            </a>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
