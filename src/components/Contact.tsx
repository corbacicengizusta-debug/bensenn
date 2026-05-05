import { motion } from 'motion/react';
import { Send, Mail, MapPin, Phone, MessageCircle } from 'lucide-react';
import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    interest: 'Web Tasarım',
    message: ''
  });

  const handleWhatsAppSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const text = `Merhaba, ItemTR ile iletişime geçmek istiyorum.\n\n*Ad Soyad:* ${formData.name}\n*E-Posta:* ${formData.email}\n*Hizmet:* ${formData.interest}\n*Mesaj:* ${formData.message}`;
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/905306640535?text=${encodedText}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-white border-b border-slate-200">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-50/50 -skew-x-12 transform origin-top-right z-0"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 font-semibold text-sm mb-6 border border-blue-100 self-start">
              İletişim
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 tracking-tight leading-[1.2] font-display">
              Projeleriniz İçin <br/> <span className="text-blue-600">Bize Ulaşın</span>
            </h2>
            <p className="text-lg text-slate-600 font-medium mb-12 max-w-md leading-relaxed">
              İster yeni bir kurumsal web sitesi, ister detaylı bir uygulama projesi olsun; fikrinizi hayata geçirmek için buradayız.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-5 group">
                <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 shadow-sm flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-sm">E-Posta</p>
                  <p className="text-slate-600">iletisim@itemtr.com</p>
                </div>
              </div>
              
              <div className="flex items-center gap-5 group">
                <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 shadow-sm flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-sm">Hızlı İletişim</p>
                  <div className="flex gap-4 mt-1">
                    <a href="tel:05306640535" className="text-slate-600 font-medium hover:text-blue-600 flex items-center gap-1"><Phone size={14} /> Telefon</a>
                    <a href="https://wa.me/905306640535" target="_blank" rel="noreferrer" className="text-slate-600 font-medium hover:text-blue-600 flex items-center gap-1"><MessageCircle size={14} /> WhatsApp</a>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-5 group">
                <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 shadow-sm flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-sm">Lokasyon</p>
                  <p className="text-slate-600">İzmir, Türkiye</p>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-100"
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-8 font-display">Proje Formu</h3>
            <form className="space-y-6" onSubmit={handleWhatsAppSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-semibold text-slate-900">Ad Soyad</label>
                  <input type="text" id="name" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/30 focus:border-blue-600 transition-all font-medium" placeholder="İsminiz" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-semibold text-slate-900">E-Posta Adresi</label>
                  <input type="email" id="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/30 focus:border-blue-600 transition-all font-medium" placeholder="E-Posta" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="interest" className="text-sm font-semibold text-slate-900">İlgilendiğiniz Hizmet</label>
                <div className="relative">
                  <select id="interest" value={formData.interest} onChange={e => setFormData({...formData, interest: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/30 focus:border-blue-600 transition-all font-medium appearance-none cursor-pointer">
                    <option>Web Tasarım</option>
                    <option>Mobil Uygulama (iOS/Android)</option>
                    <option>Özel Yazılım Projesi</option>
                    <option>E-Ticaret Sitesi</option>
                    <option>Hazır Şablonlar</option>
                    <option>Google & Meta Ads</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-semibold text-slate-900">Proje Detayları</label>
                <textarea id="message" required value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} rows={4} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/30 focus:border-blue-600 transition-all resize-none font-medium" placeholder="Projenizden bahsedin..."></textarea>
              </div>
              
              <button type="submit" className="w-full flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-lg transition-colors shadow-lg shadow-blue-600/30 text-base">
                Mesaj Gönder <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
