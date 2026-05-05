import { Helmet } from 'react-helmet-async';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import PricingBanner from '../components/PricingBanner';
import Services from '../components/Services';
import Marketplace from '../components/Marketplace';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function LandingPage() {
  return (
    <>
      <Helmet>
        <title>İzmir Web Site Yaptırma | Hazır Şablon Demo Paketleri & SEO Uyumlu Web Tasarım</title>
        <meta name="description" content="İzmir web site yaptırma için hazır şablon demo paketleri, mobil uygulama demo ve entegrasyon çözümleri. SEO uyumlu, hızlı açılan ve Google dostu web tasarımlar." />
        <meta name="keywords" content="hazır şablon, demo şablon, izmir web site yaptırma, web tasarım izmir, seo uyumlu web tasarım, mobil uygulama şablonu, e-ticaret demo, entegrasyon hizmeti" />
        <link rel="canonical" href="https://itemtr.com/" />
        <meta property="og:url" content="https://itemtr.com/" />
        <meta property="og:site_name" content="itemTR.com" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="İzmir Web Site Yaptırma | Hazır Şablon Demo Paketleri" />
        <meta property="og:description" content="itemTR hazır web sitesi şablonları, mobil uygulama demo paketleri ve entegrasyon çözümleriyle İzmir'de hızlı yayına alabileceğiniz profesyonel çözümler sunar." />
        <meta property="og:image" content="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="İzmir Web Site Yaptırma | Hazır Şablon Demo Paketleri" />
        <meta name="twitter:description" content="SEO uyumlu hazır şablon paketleriyle İzmir'de web sitesi, mobil uygulama ve entegrasyon projelerinizi hızlıca yayına alın." />
        <meta name="twitter:image" content="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80" />
        <script type="application/ld+json">{`{
          "@context": "https://schema.org",
          "@type": "WebSite",
          "url": "https://itemtr.com/",
          "name": "itemTR.com",
          "description": "itemTR hazır şablonlarla İzmir web tasarım, mobil uygulama ve entegrasyon çözümleri sunar.",
          "publisher": {
            "@type": "Organization",
            "name": "itemTR.com"
          }
        }`}</script>
      </Helmet>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans scroll-smooth">
        <div className="relative w-full overflow-hidden">
          <Navbar />
          <Hero />
          <PricingBanner />
          <Services />
          <Marketplace />
          <Contact />
          <Footer />
        </div>
      </div>
    </>
  );
}

