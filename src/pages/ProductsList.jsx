import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import ProductCard from '../components/ProductCard';
import { Loader2 } from 'lucide-react';

const ProductsList = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          fetch('/api/products'),
          fetch('/api/categories')
        ]);
        
        if (prodRes.ok) setProducts(await prodRes.json());
        if (catRes.ok) setCategories(await catRes.json());
      } catch (err) {
        console.error('Fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const getSortedProductsForCategory = (catId) => {
    return products
      .filter(p => {
        if (!p.category_data) return false;
        const ids = p.category_data.split(',').map(item => item.split(':')[0]);
        return ids.includes(catId.toString());
      })
      .sort((a, b) => {
        const orderA = parseInt(a.category_data.split(',').find(s => s.startsWith(catId + ':')).split(':')[1]) || 0;
        const orderB = parseInt(b.category_data.split(',').find(s => s.startsWith(catId + ':')).split(':')[1]) || 0;
        return orderA - orderB;
      });
  };

  const displayCategories = categories.filter(cat => 
    cat.name !== 'Ana Sayfa' && 
    getSortedProductsForCategory(cat.id).length > 0
  );

  return (
    <section className="py-32 px-6 bg-slate-50 min-h-screen">
      <Helmet>
        <title>Ürün Kataloğu | Shining 3D Dental Türkiye Çözümleri</title>
        <meta name="description" content="Ağız içi tarayıcılardan 3D yazıcılara kadar Shining 3D'nin en yeni dental teknolojilerini keşfedin. Aoralscan Elite, AccuFab-CEL ve daha fazlası." />
      </Helmet>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-extrabold text-slate-900 mb-6"
          >
            Hekimlerin En İdeal Ekosistemi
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
          displayCategories.map((category, catIdx) => {
            const categoryProducts = getSortedProductsForCategory(category.id);

            return (
              <div key={category.id} className="mb-24">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: catIdx * 0.1 }}
                  className="flex items-center gap-6 mb-12"
                >
                  <h2 className="text-3xl font-bold text-slate-800 whitespace-nowrap">
                    {category.name}
                  </h2>
                  <div className="h-px bg-slate-200 w-full" />
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                  {categoryProducts.map((product, pIdx) => (
                    <ProductCard
                      key={`${category.id}-${product.id}`}
                      {...product}
                      delay={pIdx * 0.05}
                    />
                  ))}
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
};

export default ProductsList;
