import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Activity, MessageCircle, Menu, X } from 'lucide-react';
import { useLead } from '../context/LeadContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { openLeadModal } = useLead();

  const navItems = [
    {
      name: "Ana Sayfa",
      href: location.pathname === "/" ? "#hero" : "/"
    },
    {
      name: "Ürünler",
      href: "/urunler"
    },
    {
      name: "Hakkımızda",
      href: "/hakkimizda"
    }
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-clinical-100 px-6 py-4 flex justify-between items-center">
      <Link to="/" className="flex items-center gap-2">
        <div className="w-8 h-8 bg-clinical-600 rounded-lg flex items-center justify-center">
          <Activity className="text-white w-5 h-5" />
        </div>
        <span className="text-xl font-bold text-clinical-900 tracking-tight text-nowrap">
          SHINING <span className="text-clinical-600">3D</span>
          <span className="text-clinical-400 font-light mx-2">|</span>
          <span className="text-clinical-800">IDEALDENT</span>
        </span>
      </Link>

      <div className="hidden md:flex gap-8 text-sm font-medium text-clinical-600">
        {navItems.map(item => (
          item.href.startsWith("#") ? (
            <a key={item.name} href={item.href} className="hover:text-clinical-900 transition-colors">
              {item.name}
            </a>
          ) : (
            <Link key={item.name} to={item.href} className="hover:text-clinical-900 transition-colors">
              {item.name}
            </Link>
          )
        ))}
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={() => openLeadModal('Genel İletişim')}
          className="hidden sm:flex bg-clinical-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-clinical-700 transition-all shadow-lg shadow-clinical-200 items-center gap-2"
        >
          <MessageCircle size={16} />
          İletişime Geç
        </button>
        <button
          className="md:hidden text-clinical-900"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-clinical-100 p-6 flex flex-col gap-4 md:hidden shadow-xl">
          {navItems.map(item => (
            item.href.startsWith("#") ? (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-clinical-600"
              >
                {item.name}
              </a>
            ) : (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-clinical-600"
              >
                {item.name}
              </Link>
            )
          ))}
          <button
            onClick={() => { setIsOpen(false); openLeadModal('Genel İletişim'); }}
            className="bg-clinical-600 text-white px-5 py-3 rounded-xl text-center font-semibold"
          >
            İletişime Geç
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
