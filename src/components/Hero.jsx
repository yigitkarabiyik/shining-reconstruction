import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Play, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLead } from '../context/LeadContext';

const Hero = () => {
  const [settings, setSettings] = useState({});
  const { openLeadModal } = useLead();

  useEffect(() => {
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => setSettings(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <section id="hero" className="relative pt-32 pb-20 px-6 min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src={settings.hero_image}
          alt="Shining 3D Hero"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-transparent to-slate-50" />
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-clinical-500/20 rounded-full blur-[100px] animate-pulse" />
        <div
          className="absolute bottom-1/4 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px] animate-pulse"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 text-left w-full max-w-7xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="inline-flex items-center gap-3 px-4 py-2 mb-8 text-sm font-semibold tracking-wide text-white uppercase bg-white/10 backdrop-blur-md rounded-full border border-white/20"
        >
          <div className="w-2 h-2 rounded-full bg-clinical-400 animate-ping" />
          Dijital Diş Hekimliğinde Devrim
        </motion.div>

        <h1 className="text-6xl md:text-8xl font-black text-white mb-8 leading-[1] tracking-tight">
          Shining 3D Dental: <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-clinical-400 to-blue-300">
            Dijital Geleceğin Mimarı
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-200 mb-12 max-w-3xl leading-relaxed font-light">
          Idealdent'in 20 yılı aşkın tecrübesiyle, Shining 3D'nin yüksek hassasiyetli tarama ve baskı çözümlerini keşfedin. Klinik mükemmellik ve teknolojik inovasyon bir arada.
        </p>

        <div className="flex flex-col sm:flex-row gap-6">
          <button
            onClick={() => openLeadModal('WhatsApp Kataloğu')}
            className="bg-clinical-600 text-white px-10 py-5 rounded-2xl text-xl font-bold hover:bg-clinical-500 transition-all shadow-2xl shadow-clinical-950/20 flex items-center justify-center gap-3 group"
          >
            <MessageCircle size={28} />
            WhatsApp Kataloğu
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              →
            </motion.span>
          </button>
          <Link
            to="/urunler"
            className="bg-white/10 text-white backdrop-blur-md border border-white/20 px-10 py-5 rounded-2xl text-xl font-bold hover:bg-white/20 transition-all flex items-center justify-center gap-3"
          >
            <Play size={24} fill="currentColor" />
            Kataloğu Keşfet
          </Link>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-white/50 text-sm font-medium tracking-widest uppercase">
          Keşfet
        </span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="text-white w-8 h-8 opacity-50" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
