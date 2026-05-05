import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function ContactPage() {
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
      <main className="flex-1">
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
