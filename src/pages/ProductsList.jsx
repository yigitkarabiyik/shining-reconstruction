import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { Loader2 } from 'lucide-react';

const ProductsList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const categories = ["Ağız İçi Tarayıcılar", "Yüz Tarayıcı", "ChairSide"];

  useEffect(() => {
    fetch('http://localhost:5005/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <section className="py-32 px-6 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-extrabold text-slate-900 mb-6"
          >
            Ürün Kataloğumuz
          </motion.h1>
          <div className="h-1.5 w-24 bg-clinical-600 mx-auto rounded-full mb-8" />
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Shining 3D'nin sunduğu kapsamlı dijital diş hekimliği çözümlerini keşfedin. Tarayıcılardan yazıcılara, tam entegre iş akışı.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin text-clinical-600" size={64} />
          </div>
        ) : (
          categories.map((category, catIdx) => (
            <div key={category} className="mb-24">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIdx * 0.1 }}
                className="flex items-center gap-6 mb-12"
              >
                <h2 className="text-3xl font-bold text-slate-800 whitespace-nowrap">
                  {category}
                </h2>
                <div className="h-px bg-slate-200 w-full" />
              </motion.div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {products
                  .filter((p) => p.category === category)
                  .map((product, pIdx) => (
                    <ProductCard
                      key={product.id}
                      {...product}
                      delay={pIdx * 0.05}
                    />
                  ))}
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default ProductsList;
