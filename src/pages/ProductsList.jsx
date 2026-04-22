import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { Loader2 } from 'lucide-react';

const ProductsList = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch categories first to then fetch sorted products for each
        const catRes = await fetch('/api/categories');
        if (catRes.ok) {
          const cats = await catRes.json();
          setCategories(cats);

          // Now fetch ALL products. The backend GROUP_CONCAT might not be enough for perfect per-category sorting
          // in a single global fetch. Let's get them and sort them on frontend based on the category_data
          const prodRes = await fetch('/api/products');
          if (prodRes.ok) {
            setProducts(await prodRes.json());
          }
        }
      } catch (err) {
        console.error('Fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Helper to get products for a specific category, sorted by that category's display_order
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

  // Filter categories to show only those that are NOT "Ana Sayfa" and HAVE products
  const displayCategories = categories.filter(cat => 
    cat.name !== 'Ana Sayfa' && 
    getSortedProductsForCategory(cat.id).length > 0
  );

  return (
    <section className="py-32 px-6 bg-slate-50 min-h-screen">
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
