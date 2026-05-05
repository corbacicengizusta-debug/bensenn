import { motion } from 'motion/react';
import { Palette, Globe, Smartphone, MonitorPlay, Blocks, Rocket } from 'lucide-react';

const services = [
  {
    icon: <Globe size={32} className="text-blue-600" />,
    title: "İzmir Web Site Yaptırma",
    description: "İzmir'de kurumsal kimliğinizi yansıtan, güven veren ve müşterilerinizi etkileyen profesyonel web sitesi yaptırma çözümleri."
  },
  {
    icon: <Palette size={32} className="text-blue-600" />,
    title: "SEO Uyumlu Web Tasarım",
    description: "Google aramalarında üst sıralara çıkmanız için tüm teknik SEO kriterlerine uygun, hızlı ve SEO uyumlu web tasarım hizmetleri."
  },
  {
    icon: <Smartphone size={32} className="text-blue-600" />,
    title: "Mobil Uygulama Geliştirme",
    description: "Cihaz fark etmeksizin tüm ekranlarda kusursuz çalışan iOS ve Android tabanlı özel mobil uygulama projeleri."
  },
  {
    icon: <MonitorPlay size={32} className="text-blue-600" />,
    title: "E-Ticaret Yazılımları",
    description: "İzmir web tasarım ajansımızla satışlarınızı artıracak, güvenli ödeme altyapısına sahip profesyonel e-ticaret siteleri."
  },
  {
    icon: <Blocks size={32} className="text-blue-600" />,
    title: "Google Ads Reklam Yönetimi",
    description: "İzmir dijital reklam ajansı olarak Google Ads ve Meta reklamlarıyla doğru hedef kitleye ulaşıp gelirinizi maksimize ediyoruz."
  },
  {
    icon: <Rocket size={32} className="text-blue-600" />,
    title: "Kesintisiz Destek & Danışmanlık",
    description: "Siteniz yayına girdikten sonra da yanınızdayız. İçerik güncelleme, teknik destek ve kurumsal dijital danışmanlık hizmeti."
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 relative bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 font-semibold text-sm mb-6 border border-blue-100"
          >
            Hizmetlerimiz
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-slate-900 font-display"
          >
            Dijital Reklam Ajansı <br/>
            <span className="text-blue-600">Çözümlerimiz</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 font-medium leading-relaxed"
          >
            İzmir web site yaptırma ve reklam yönetimi ihtiyaçlarınız için ihtiyacınız olan tüm güncel teknolojileri profesyonellikle sunuyoruz.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-blue-100 transition-all duration-300 group"
            >
              <div className="mb-6 w-16 h-16 rounded-xl bg-blue-50 flex items-center justify-center group-hover:scale-110 group-hover:bg-blue-600 transition-all duration-300">
                <div className="group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
