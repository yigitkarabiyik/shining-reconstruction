import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Award, User, CheckCircle2, Activity } from 'lucide-react';

const About = () => {
  const [settings, setSettings] = useState({});

  useEffect(() => {
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => setSettings(data))
      .catch(err => console.error('Settings fetch error:', err));
  }, []);

  return (
    <section className="bg-white min-h-screen">
      <div className="relative pt-48 pb-24 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={settings.hero_image}
            alt="Branding Background"
            className="w-full h-full object-cover opacity-10 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-clinical-600 font-bold tracking-[0.3em] uppercase text-sm mb-6 block"
          >
            Shining 3D Dental Türkiye Partneri
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-8xl font-black text-slate-900 mb-8"
          >
            Idealdent
          </motion.h1>
          <div className="h-2 w-32 bg-clinical-600 mx-auto rounded-full" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-32">
        <div className="flex flex-col lg:flex-row items-center gap-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-8">
              20 Yıllık Güven ve Teknoloji
            </h2>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Türkiye'nin dijital diş hekimliği dönüşümünde 20 yılı aşkın süredir öncü rol üstlenen Idealdent, Shining 3D Dental'in stratejik ortağı olarak en yeni teknolojileri kliniğinize taşıyor.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              {[
                {
                  icon: Award,
                  title: "Vizyonumuz",
                  desc: "Her kliniği uçtan uca dijital iş akışıyla modernize etmek."
                },
                {
                  icon: User,
                  title: "Uzman Kadro",
                  desc: "Derinlemesine teknik destek ve klinik eğitim süreçleri."
                },
                {
                  icon: Activity,
                  title: "Teknoloji",
                  desc: "Shining 3D'nin en yeni ve hassas sistemleri."
                },
                {
                  icon: CheckCircle2,
                  title: "Güven",
                  desc: "Sektördeki 20 yılı aşkın köklü tecrübe."
                }
              ].map((item, idx) => (
                <div key={idx} className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow">
                  <item.icon className="text-clinical-600 mb-4" size={28} />
                  <h3 className="text-xl font-bold text-clinical-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-sm">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex gap-12 pt-8 border-t border-slate-100">
              <div>
                <div className="text-5xl font-black text-clinical-600 mb-2">20+ Yıl</div>
                <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">Sektör Tecrübesi</div>
              </div>
              <div>
                <div className="text-5xl font-black text-clinical-600 mb-2">1000+</div>
                <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">Mutlu Klinik</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1 relative"
          >
            <div className="absolute -inset-10 bg-gradient-to-tr from-clinical-200/50 to-blue-200/50 rounded-full blur-3xl opacity-50" />
            <div className="relative bg-white p-4 rounded-[4rem] border border-slate-200 shadow-2xl overflow-hidden group">
              <img
                src={settings.about_page_image_1}
                alt="Idealdent Branding"
                className="w-full h-full object-cover rounded-[3rem] transform group-hover:scale-105 transition-transform duration-1000"
              />
              <motion.img
                animate={{ y: [0, -20, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                src={settings.about_page_image_2}
                alt="Highlight Device"
                className="absolute -bottom-10 -right-10 w-2/3 drop-shadow-[0_35px_35px_rgba(0,0,0,0.5)] z-20"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
