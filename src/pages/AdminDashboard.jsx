import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Plus, 
  Trash2, 
  Edit2, 
  Upload, 
  LogOut, 
  Eye, 
  EyeOff,
  Package,
  LayoutDashboard,
  Check,
  X,
  Loader2
} from 'lucide-react';

const AdminDashboard = () => {
  const { token, logout } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    id: '',
    title: '',
    category: '',
    description: '',
    image: '',
    active: 1
  });

  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost:5005/api/admin/products', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok) setProducts(data);
      else setError('Ürünler yüklenemedi');
    } catch (err) {
      setError('Bağlantı hatası');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const data = new FormData();
    data.append('image', file);

    try {
      const response = await fetch('http://localhost:5005/api/admin/upload', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: data
      });
      const resData = await response.json();
      if (response.ok) {
        setFormData(prev => ({ ...prev, image: resData.url }));
      }
    } catch (err) {
      alert('Resim yüklenemedi');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = isEditing 
      ? `http://localhost:5005/api/admin/products/${isEditing}` 
      : 'http://localhost:5005/api/admin/products';
    
    const method = isEditing ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method,
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        fetchProducts();
        setShowForm(false);
        setIsEditing(null);
        setFormData({ id: '', title: '', category: '', description: '', image: '', active: 1 });
      }
    } catch (err) {
      alert('İşlem başarısız');
    }
  };

  const handleEdit = (product) => {
    setIsEditing(product.id);
    setFormData(product);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Bu ürünü silmek istediğinize emin misiniz?')) return;
    try {
      const response = await fetch(`http://localhost:5005/api/admin/products/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) fetchProducts();
    } catch (err) {
      alert('Silme işlemi başarısız');
    }
  };

  const toggleVisibility = async (product) => {
    try {
      const response = await fetch(`http://localhost:5005/api/admin/products/${product.id}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ ...product, active: product.active ? 0 : 1 })
      });
      if (response.ok) fetchProducts();
    } catch (err) {
      alert('Güncelleme başarısız');
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <Loader2 className="animate-spin text-clinical-600" size={48} />
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white p-6 flex flex-col">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-10 h-10 bg-clinical-500 rounded-xl flex items-center justify-center">
            <LayoutDashboard size={24} />
          </div>
          <span className="font-black text-xl tracking-tight">ADMIN</span>
        </div>

        <nav className="flex-grow space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-clinical-600 rounded-xl font-bold transition-all">
            <Package size={20} /> Ürünler
          </button>
        </nav>

        <button 
          onClick={logout}
          className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-white/5 rounded-xl font-bold transition-all"
        >
          <LogOut size={20} /> Çıkış Yap
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h1 className="text-3xl font-black text-slate-900">Ürün Yönetimi</h1>
              <p className="text-slate-500 font-medium">Katalogdaki tüm ürünleri buradan yönetebilirsiniz</p>
            </div>
            <button 
              onClick={() => {
                setIsEditing(null);
                setFormData({ id: '', title: '', category: '', description: '', image: '', active: 1 });
                setShowForm(true);
              }}
              className="bg-clinical-600 hover:bg-clinical-500 text-white px-6 py-3 rounded-xl font-black flex items-center gap-2 shadow-lg shadow-clinical-600/20 transition-all"
            >
              <Plus size={20} /> YENİ ÜRÜN EKLE
            </button>
          </div>

          {/* Form Modal */}
          {showForm && (
            <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm z-50 flex items-center justify-center p-6">
              <div className="bg-white rounded-[2.5rem] w-full max-w-2xl p-10 shadow-2xl relative">
                <button 
                  onClick={() => setShowForm(false)}
                  className="absolute top-8 right-8 text-slate-400 hover:text-slate-900"
                >
                  <X size={24} />
                </button>
                <h2 className="text-2xl font-black text-slate-900 mb-8">
                  {isEditing ? 'Ürünü Düzenle' : 'Yeni Ürün Ekle'}
                </h2>

                <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Ürün ID (URL için)</label>
                    <input
                      name="id"
                      value={formData.id}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 focus:outline-none focus:border-clinical-600"
                      placeholder="orn: aoralscan-3"
                      required
                      disabled={!!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Kategori</label>
                    <input
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 focus:outline-none focus:border-clinical-600"
                      placeholder="orn: Ağız İçi Tarayıcılar"
                      required
                    />
                  </div>
                  <div className="col-span-2 space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Ürün Başlığı</label>
                    <input
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 focus:outline-none focus:border-clinical-600"
                      placeholder="Ürün adı"
                      required
                    />
                  </div>
                  <div className="col-span-2 space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Açıklama</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 h-32 resize-none focus:outline-none focus:border-clinical-600"
                      placeholder="Ürün açıklaması..."
                      required
                    />
                  </div>
                  <div className="col-span-2 space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Ürün Görseli</label>
                    <div className="flex gap-4 items-center">
                      <div className="w-20 h-20 bg-slate-100 rounded-xl flex items-center justify-center overflow-hidden border border-slate-200">
                        {formData.image ? (
                          <img 
                            src={formData.image.startsWith('/') ? `http://localhost:5005${formData.image}` : formData.image} 
                            className="w-full h-full object-contain" 
                          />
                        ) : (
                          <Upload className="text-slate-300" />
                        )}
                      </div>
                      <div className="flex-grow">
                        <input
                          type="file"
                          onChange={handleImageUpload}
                          className="hidden"
                          id="image-upload"
                          accept="image/*"
                        />
                        <label 
                          htmlFor="image-upload"
                          className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-lg font-bold text-sm cursor-pointer inline-block transition-colors"
                        >
                          Görsel Seç
                        </label>
                        <p className="text-xs text-slate-400 mt-1">PNG, JPG veya WEBP (Max 2MB)</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-span-2 flex justify-end gap-4 mt-4">
                    <button 
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="px-6 py-3 font-bold text-slate-500"
                    >
                      Vazgeç
                    </button>
                    <button 
                      type="submit"
                      className="bg-slate-900 text-white px-10 py-3 rounded-xl font-black shadow-xl"
                    >
                      {isEditing ? 'GÜNCELLE' : 'KAYDET'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Product Table */}
          <div className="bg-white rounded-[2rem] border border-slate-200 overflow-hidden shadow-sm">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-widest">Görsel</th>
                  <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-widest">Ürün Bilgisi</th>
                  <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-widest">Kategori</th>
                  <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-widest text-center">Durum</th>
                  <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-widest text-right">İşlemler</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-4">
                      <div className="w-16 h-16 bg-slate-100 rounded-xl overflow-hidden p-2 border border-slate-200">
                        <img 
                          src={product.image.startsWith('/') ? `http://localhost:5005${product.image}` : product.image} 
                          className="w-full h-full object-contain" 
                          alt={product.title} 
                        />
                      </div>
                    </td>
                    <td className="px-8 py-4">
                      <div className="font-bold text-slate-900">{product.title}</div>
                      <div className="text-sm text-slate-400 font-medium">ID: {product.id}</div>
                    </td>
                    <td className="px-8 py-4">
                      <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-bold">
                        {product.category}
                      </span>
                    </td>
                    <td className="px-8 py-4 text-center">
                      <button 
                        onClick={() => toggleVisibility(product)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                          product.active 
                            ? 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100' 
                            : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                        }`}
                      >
                        {product.active ? <Eye size={14} /> : <EyeOff size={14} />}
                        {product.active ? 'Aktif' : 'Gizli'}
                      </button>
                    </td>
                    <td className="px-8 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={() => handleEdit(product)}
                          className="p-2 text-slate-400 hover:text-clinical-600 hover:bg-clinical-50 rounded-lg transition-all"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button 
                          onClick={() => handleDelete(product.id)}
                          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
