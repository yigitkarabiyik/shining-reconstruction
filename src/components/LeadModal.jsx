import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Loader2, CheckCircle2 } from 'lucide-react';
import { useLead } from '../context/LeadContext';

const LeadModal = () => {
  const { isModalOpen, closeLeadModal, contextProduct } = useLead();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          productContext: contextProduct || 'Genel İletişim'
        })
      });

      if (response.ok) {
        setSubmitted(true);
        setTimeout(() => {
          closeLeadModal();
          setSubmitted(false);
          setFormData({ firstName: '', lastName: '', phone: '' });
        }, 3000);
      }
    } catch (err) {
      alert('Bir hata oluştu, lütfen tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLeadModal}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden"
          >
            <button
              onClick={closeLeadModal}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-900 transition-colors z-10"
            >
              <X size={24} />
            </button>

            <div className="p-10 text-center">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-10 flex flex-col items-center"
                >
                  <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="text-emerald-600" size={40} />
                  </div>
                  <h2 className="text-3xl font-black text-slate-900 mb-4">Talebiniz Alındı!</h2>
                  <p className="text-slate-500 font-medium leading-relaxed">
                    En kısa sürede uzman ekibimiz sizinle iletişime geçecektir. <br /> İlginiz için teşekkür ederiz.
                  </p>
                </motion.div>
              ) : (
                <>
                  <div className="mb-8">
                    <span className="text-clinical-600 font-bold tracking-widest uppercase text-xs mb-3 block">
                      Lead Formu
                    </span>
                    <h2 className="text-3xl font-black text-slate-900 mb-2">
                      Bilgi Alın
                    </h2>
                    <p className="text-slate-500 font-medium">
                      {contextProduct ? (
                        <><strong>{contextProduct}</strong> ürünü hakkında detaylı bilgi için formu doldurun.</>
                      ) : (
                        "Size en uygun çözümleri sunabilmemiz için iletişim bilgilerinizi bırakın."
                      )}
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4 text-left">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Adınız</label>
                        <input
                          required
                          type="text"
                          value={formData.firstName}
                          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 focus:outline-none focus:border-clinical-600 transition-colors"
                          placeholder="Örn: Ahmet"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Soyadınız *</label>
                        <input
                          required
                          type="text"
                          value={formData.lastName}
                          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 focus:outline-none focus:border-clinical-600 transition-colors"
                          placeholder="Örn: Yılmaz"
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Cep Telefonu *</label>
                      <input
                        required
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 focus:outline-none focus:border-clinical-600 transition-colors"
                        placeholder="Örn: 05xx xxx xx xx"
                      />
                    </div>

                    <button
                      disabled={loading}
                      type="submit"
                      className="w-full bg-clinical-600 text-white py-5 rounded-2xl font-black uppercase tracking-[0.2em] shadow-xl shadow-clinical-200 hover:bg-clinical-500 transition-all flex items-center justify-center gap-3 mt-6"
                    >
                      {loading ? (
                        <Loader2 className="animate-spin" />
                      ) : (
                        <>GÖNDER <Send size={18} /></>
                      )}
                    </button>
                    
                    <p className="text-[10px] text-slate-400 text-center mt-6 uppercase tracking-tighter">
                      Verileriniz güvenle saklanır ve CRM sistemimize iletilir.
                    </p>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default LeadModal;
