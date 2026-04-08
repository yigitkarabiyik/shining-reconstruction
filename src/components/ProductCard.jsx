import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const ProductCard = ({ id, image, title, description, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: delay }}
      className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-xl hover:shadow-clinical-100/50 transition-all group flex flex-col items-center text-center"
    >
      <div className="w-full aspect-square bg-clinical-50/50 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-105 transition-transform duration-500 overflow-hidden p-4">
        <img
          src={image.startsWith('/') ? `http://localhost:5005${image}` : image}
          alt={title}
          className="w-full h-full object-contain drop-shadow-2xl"
        />
      </div>
      <h3 className="text-2xl font-bold text-slate-900 mb-4">
        {title}
      </h3>
      <p className="text-slate-600 leading-relaxed text-sm mb-6">
        {description}
      </p>
      <Link
        to={`/urun/${id}`}
        className="mt-auto text-clinical-600 font-bold hover:text-clinical-700 underline-offset-4 hover:underline transition-colors"
      >
        Detayları Görüntüle
      </Link>
    </motion.div>
  );
};

export default ProductCard;
