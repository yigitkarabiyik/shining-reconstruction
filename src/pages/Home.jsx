import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MessageCircle, CheckCircle2, User, ChevronRight, Loader2 } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import Hero from '../components/Hero';
import { useLead } from '../context/LeadContext';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [settings, setSettings] = useState({});
  const [loading, setLoading] = useState(true);
  const { openLeadModal } = useLead();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, setRes] = await Promise.all([
          fetch('/api/products?category=Ana%20Sayfa'),
          fetch('/api/settings')
        ]);
        if (prodRes.ok) setProducts(await prodRes.ok ? await prodRes.json() : []);
        if (setRes.ok) setSettings(await setRes.json());
      } catch (err) {
        console.error('Fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <main>
      <Helmet>
        <title>Shining 3D Dental Türkiye | İdeal Ekosistem ve Dijital Diş Hekimliği</title>
        <meta name="description" content="Shining 3D Dental Türkiye yetkili ortağı Idealdent ile dijital diş hekimliğinde devrim. Ağız içi tarayıcılar, 3D yazıcılar ve tam entegre klinik çözümleri." />
        <meta name="keywords" content="shining 3d, dental tarayıcı, ağız içi tarayıcı, aoralscan, accufab, dijital diş hekimliği, idealdent" />
      </Helmet>

      <Hero />

      {/* Ecosystem Section */}
      <section id="ecosystem" className="py-32 px-6 bg-slate-950 text-white overflow-hidden relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-20 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-clinical-500 rounded-full blur-[150px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500 rounded-full blur-[150px]" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-24">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-clinical-400 font-bold tracking-[0.2em] uppercase text-sm mb-4 block"
            >
              Uçtan Uca Dijital Çözüm
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-6xl font-black mb-8"
            >
              İdeal Ekosistem Çalışıyor
            </motion.h2>
            <div className="h-1.5 w-32 bg-gradient-to-r from-clinical-600 to-blue-400 mx-auto rounded-full" />
            <p className="mt-10 text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
              Tarama, tasarım ve üretim süreçlerini tek bir çatı altında birleştiren, birbiriyle tam uyumlu Shining 3D ekosistemiyle kliniğinizi geleceğe hazırlayın.
            </p>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-clinical-500/0 via-clinical-500/50 to-clinical-500/0 -translate-y-1/2" />
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10">
              {loading ? (
                <div className="col-span-5 flex justify-center py-20">
                   <Loader2 className="animate-spin text-clinical-500" size={48} />
                </div>
              ) : products.map((product, idx) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15 }}
                  className="group"
                >
                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[2.5rem] hover:bg-white/10 transition-all duration-500 hover:-translate-y-4 h-full flex flex-col items-center text-center">
                    <div className="w-12 h-12 bg-clinical-500 rounded-full flex items-center justify-center mb-8 font-black text-xl shadow-lg shadow-clinical-500/20">
                      {idx + 1}
                    </div>
                    <div className="aspect-square w-full mb-8 relative">
                      <div className="absolute inset-0 bg-clinical-500/10 rounded-full blur-2xl group-hover:bg-clinical-500/20 transition-colors" />
                      <img
                        src={product.image.startsWith('/') ? `${product.image}` : product.image}
                        alt={product.title}
                        className="w-full h-full object-contain relative z-10 drop-shadow-2xl transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">
                      {product.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-grow">
                      {product.description}
                    </p>
                    <div className="flex flex-col gap-3 w-full">
                        <Link
                        to={`/urun/${product.id}`}
                        className="inline-flex items-center justify-center gap-2 text-clinical-400 font-bold hover:text-white transition-colors group/link"
                        >
                        Detaylar <ChevronRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                        </Link>
                        <button
                        onClick={() => openLeadModal(product.title)}
                        className="bg-white/10 hover:bg-clinical-600 text-white py-3 rounded-xl font-bold text-xs transition-all uppercase tracking-widest"
                        >
                        Hızlı Bilgi
                        </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-32 px-6 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Uzman Görüşleri
            </h2>
            <div className="h-1 w-20 bg-clinical-600 mx-auto rounded-full" />
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Dr. Orkun Demir",
                title: "Diş Hekimi",
                quote: "Aoralscan Elite ile yakaladığımız pasif uyum, klinik başarımızı bir üst seviyeye taşıdı."
              },
              {
                name: "Prof. Dr. Hakan Özyuacı",
                title: "Protez Uzmanı",
                quote: "İmplant üstü ölçü doğruluğunda Shining 3D teknolojisi tartışmasız en güvenilir çözüm."
              },
              {
                name: "Dr. Önder Özdenkaya",
                title: "Diş Hekimi",
                quote: "Scan-Design-Print iş akışı sayesinde hızlı ve tutarlı sonuçlar alıyoruz, hastalarımız çok memnun."
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-8 bg-white border border-slate-200 rounded-3xl relative"
              >
                <div className="mb-6 text-clinical-600">
                  <MessageCircle size={32} fill="currentColor" className="opacity-10" />
                </div>
                <p className="text-slate-700 italic mb-8 text-lg leading-relaxed">
                  "{item.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-clinical-200 rounded-full flex items-center justify-center">
                    <User className="text-clinical-700 w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{item.name}</h4>
                    <p className="text-sm text-slate-500 font-medium">{item.title}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Home Section */}
      <section id="about-home" className="py-32 px-6 bg-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-[0.03] pointer-events-none">
          <img src={settings.about_home_image} alt="Brand BG" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1"
          >
            <div className="relative">
              <div className="absolute -inset-8 bg-gradient-to-tr from-clinical-100 to-transparent rounded-3xl blur-2xl opacity-50" />
              <div className="relative bg-white p-8 rounded-[3rem] border border-slate-200 shadow-2xl overflow-hidden group">
                <img
                  src={settings.about_home_image}
                  alt="Idealdent Branding"
                  className="w-full h-full object-cover rounded-2xl transform group-hover:scale-105 transition-transform duration-1000"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1"
          >
            <span className="text-clinical-600 font-bold tracking-widest uppercase text-sm mb-4 block">
              Gelecek Burada
            </span>
            <h2 className="text-5xl font-black text-slate-900 mb-8 leading-tight">
              Idealdent ile Dijital Dönüşüm
            </h2>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Idealdent, 20 yılı aşkın tecrübesiyle Türkiye'nin önde gelen dijital diş hekimliği çözümleri sağlayıcısıdır. Shining 3D Dental'in strategic ortağı olarak, kliniğinize sadece cihaz değil, uçtan uca bir gelecek vizyonu getiriyoruz.
            </p>
            <div className="space-y-4 mb-10">
              {["Yetkili Distribütör Güvencesi", "Kapsamlı Teknik Destek ve Eğitim", "Yüksek Hassasiyetli Teknoloji"].map((text, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="text-clinical-600" size={24} />
                  <span className="text-lg font-bold text-slate-800">{text}</span>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-10 p-8 bg-slate-50 rounded-3xl border border-slate-100">
              <div>
                <div className="text-4xl font-black text-clinical-600 mb-2">20+ Yıl</div>
                <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">Sektör Tecrübesi</div>
              </div>
              <div>
                <div className="text-4xl font-black text-clinical-600 mb-2">%100</div>
                <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">Müşteri Memnuniyeti</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Home;
