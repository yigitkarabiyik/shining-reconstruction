import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, Award, CheckCircle2, MessageCircle, Loader2 } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { useLead } from '../context/LeadContext';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { openLeadModal } = useLead();

  useEffect(() => {
    window.scrollTo(0, 0);
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        const p = data.find((item) => item.id === id);
        setProduct(p);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-clinical-600" size={64} />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6">
        <h1 className="text-2xl font-bold mb-4 text-slate-800">
          Ürün bulunamadı.
        </h1>
        <Link
          to="/urunler"
          className="bg-clinical-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-clinical-500 transition-all"
        >
          Ürünlere Geri Dön
        </Link>
      </div>
    );
  }

  const features = [
    "Orijinal Shining 3D teknolojisi",
    "Yüksek hassasiyet ve güvenilirlik",
    "Klinik içi iş akışına tam entegrasyon",
    "Açık sistem mimarisi",
    "Ergonomik ve kullanıcı dostu tasarım"
  ];

  return (
    <div className="min-h-screen bg-white pt-24">
      <Helmet>
        <title>{`${product.title} | Shining 3D Dental Türkiye`}</title>
        <meta name="description" content={`${product.title} hakkında detaylı bilgi, teknik özellikler ve klinik avantajlar. Shining 3D dental çözümleri.`} />
      </Helmet>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <Link
          to="/urunler"
          className="flex items-center gap-2 text-slate-500 hover:text-clinical-600 transition-colors font-medium mb-8 group"
        >
          <ChevronLeft
            size={20}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Tüm Ürünlere Dön
        </Link>

        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1 w-full"
          >
            <div className="bg-slate-50 rounded-[40px] p-12 aspect-square flex items-center justify-center relative overflow-hidden border border-slate-100 shadow-inner group">
              <div className="absolute top-0 right-0 p-8">
                <Award className="text-clinical-200 w-16 h-16" />
              </div>
              <motion.img
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
                src={product.image.startsWith('/') ? `${product.image}` : product.image}
                alt={product.title}
                className="w-full h-full object-contain drop-shadow-2xl z-10 transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-clinical-50/50 to-transparent" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1 space-y-8"
          >
            <div>
              <span className="inline-block px-4 py-1.5 mb-4 text-xs font-bold tracking-widest text-clinical-600 uppercase bg-clinical-50 rounded-full border border-clinical-100">
                {product.category_names?.split(',')[0] || 'Shining 3D'}
              </span>
              <h1 className="text-5xl font-black text-slate-900 mb-6">
                {product.title}
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed mb-8">
                {product.description}
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <CheckCircle2 className="text-clinical-600" size={24} />
                Temel Özellikler
              </h3>
              <ul className="grid grid-cols-1 gap-3">
                {features.map((feature, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * idx + 0.3 }}
                    className="flex items-center gap-3 text-slate-700 bg-slate-50 p-4 rounded-2xl border border-slate-100 hover:border-clinical-200 transition-colors"
                  >
                    <div className="w-2 h-2 bg-clinical-500 rounded-full" />
                    <span className="font-medium">{feature}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="p-8 bg-clinical-950 rounded-[2.5rem] text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-clinical-200/50 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-clinical-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10 flex items-center gap-4">
                <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md">
                  <MessageCircle size={32} />
                </div>
                <div>
                  <h4 className="font-bold text-xl">Hemen Bilgi Alın</h4>
                  <p className="text-white/60 text-sm">
                    Fiyat ve teknik detaylar için uzmanımızla görüşün.
                  </p>
                </div>
              </div>
              <button
                onClick={() => openLeadModal(product.title)}
                className="relative z-10 w-full md:w-auto bg-clinical-600 text-white px-10 py-5 rounded-2xl font-bold hover:bg-clinical-500 transition-all text-center shadow-xl uppercase tracking-widest"
              >
                Bilgi Al
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
