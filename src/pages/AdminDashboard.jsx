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
  Settings as SettingsIcon,
  Layers,
  X,
  Loader2,
  Star
} from 'lucide-react';

const AdminDashboard = () => {
  const { token, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [siteSettings, setSiteSettings] = useState({});
  const [loading, setLoading] = useState(true);
  
  const [isEditing, setIsEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  
  const [formData, setFormData] = useState({
    id: '',
    title: '',
    category_ids: [], // Array of objects: { id, order }
    description: '',
    image: '',
    active: 1
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const headers = { 'Authorization': `Bearer ${token}` };
      const [prodRes, catRes, setRes] = await Promise.all([
        fetch('/api/admin/products', { headers }),
        fetch('/api/categories'),
        fetch('/api/settings')
      ]);

      if (prodRes.ok) setProducts(await prodRes.json());
      if (catRes.ok) setCategories(await catRes.json());
      if (setRes.ok) setSiteSettings(await setRes.json());
    } catch (err) {
      console.error('Data fetch error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCategoryToggle = (catId) => {
    setFormData(prev => {
      const current = prev.category_ids || [];
      const exists = current.find(c => c.id === catId);
      if (exists) {
        return { ...prev, category_ids: current.filter(c => c.id !== catId) };
      } else {
        return { ...prev, category_ids: [...current, { id: catId, order: 0 }] };
      }
    });
  };

  const handleOrderChange = (catId, newOrder) => {
    setFormData(prev => ({
      ...prev,
      category_ids: prev.category_ids.map(c => 
        c.id === catId ? { ...c, order: parseInt(newOrder) || 0 } : c
      )
    }));
  };

  const handleImageUpload = async (e, targetField = 'image') => {
    const file = e.target.files[0];
    if (!file) return;
    const data = new FormData();
    data.append('image', file);
    try {
      const response = await fetch('/api/admin/upload', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: data
      });
      const resData = await response.json();
      if (response.ok) {
        if (targetField === 'image') setFormData(prev => ({ ...prev, image: resData.url }));
        else updateSiteSetting(targetField, resData.url);
      }
    } catch (err) { alert('Resim yüklenemedi'); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = isEditing ? `/api/admin/products/${isEditing}` : '/api/admin/products';
    try {
      const response = await fetch(url, {
        method: isEditing ? 'PUT' : 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        fetchData();
        setShowForm(false);
        setIsEditing(null);
        resetProductForm();
      }
    } catch (err) { alert('İşlem başarısız'); }
  };

  const resetProductForm = () => {
    setFormData({ id: '', title: '', category_ids: [], description: '', image: '', active: 1 });
  };

  const handleEdit = (product) => {
    setIsEditing(product.id);
    // Transform "id1:ord1,id2:ord2" string from API to objects
    const catArray = product.category_data ? product.category_data.split(',').map(item => {
        const [id, order] = item.split(':');
        return { id: parseInt(id), order: parseInt(order) };
    }) : [];

    setFormData({
        ...product,
        category_ids: catArray
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Emin misiniz?')) return;
    const response = await fetch(`/api/admin/products/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (response.ok) fetchData();
  };

  const toggleVisibility = async (product) => {
    const catArray = product.category_data ? product.category_data.split(',').map(item => {
        const [id, order] = item.split(':');
        return { id: parseInt(id), order: parseInt(order) };
    }) : [];

    const response = await fetch(`/api/admin/products/${product.id}`, {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ 
          ...product, 
          active: product.active ? 0 : 1,
          category_ids: catArray
      })
    });
    if (response.ok) fetchData();
  };

  const handleAddCategory = async () => {
    if (!newCategoryName) return;
    const response = await fetch('/api/admin/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ name: newCategoryName })
    });
    if (response.ok) { setNewCategoryName(''); fetchData(); }
  };

  const handleDeleteCategory = async (id) => {
    if (!window.confirm('Emin misiniz?')) return;
    const response = await fetch(`/api/admin/categories/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (response.ok) fetchData();
    else alert('Sistem kategorisi silinemez veya kategori dolu.');
  };

  const updateSiteSetting = async (key, value) => {
    const response = await fetch('/api/admin/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ settings: { [key]: value } })
    });
    if (response.ok) fetchData();
  };

  if (loading && !products.length) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <aside className="w-64 bg-slate-900 text-white p-6 flex flex-col fixed h-full z-20">
        <div className="flex items-center gap-3 mb-10 px-2">
          <LayoutDashboard className="text-clinical-500" />
          <span className="font-black text-xl">ADMIN CMS</span>
        </div>
        <nav className="flex-grow space-y-2">
          {['products', 'categories', 'site-settings'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${activeTab === tab ? 'bg-clinical-600' : 'hover:bg-white/5 text-slate-400'}`}>
              {tab === 'products' && <Package size={20} />}
              {tab === 'categories' && <Layers size={20} />}
              {tab === 'site-settings' && <SettingsIcon size={20} />}
              {tab === 'products' ? 'Ürünler' : tab === 'categories' ? 'Kategoriler' : 'Site Ayarları'}
            </button>
          ))}
        </nav>
        <button onClick={logout} className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white font-bold"><LogOut size={20} /> Çıkış</button>
      </aside>

      <main className="flex-grow p-10 ml-64">
        {activeTab === 'products' && (
          <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-10">
              <h1 className="text-3xl font-black text-slate-900">Ürün Yönetimi</h1>
              <button onClick={() => { setIsEditing(null); resetProductForm(); setShowForm(true); }} className="bg-clinical-600 text-white px-6 py-3 rounded-xl font-black flex items-center gap-2"><Plus size={20} /> YENİ ÜRÜN</button>
            </div>
            <div className="bg-white rounded-[2rem] border border-slate-200 overflow-hidden shadow-sm">
              <table className="w-full text-left">
                <thead className="bg-slate-50 border-b border-slate-100">
                  <tr>
                    <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-widest">Görsel</th>
                    <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-widest">Ürün Bilgisi</th>
                    <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-widest text-center">Durum</th>
                    <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-widest text-right">İşlemler</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {products.map((product) => (
                    <tr key={product.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-8 py-4"><img src={product.image} className="w-12 h-12 object-contain bg-slate-100 rounded-lg p-1" /></td>
                      <td className="px-8 py-4">
                        <div className="font-bold text-slate-900">{product.title}</div>
                        <div className="text-xs text-slate-400">ID: {product.id}</div>
                      </td>
                      <td className="px-8 py-4 text-center">
                        <button onClick={() => toggleVisibility(product)} className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 mx-auto ${product.active ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                          {product.active ? <Eye size={14} /> : <EyeOff size={14} />} {product.active ? 'Aktif' : 'Gizli'}
                        </button>
                      </td>
                      <td className="px-8 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button onClick={() => handleEdit(product)} className="p-2 text-slate-400 hover:text-clinical-600"><Edit2 size={18} /></button>
                          <button onClick={() => handleDelete(product.id)} className="p-2 text-slate-400 hover:text-red-500"><Trash2 size={18} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'categories' && (
          <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl font-black text-slate-900 mb-10">Kategori Yönetimi</h1>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 mb-8 flex gap-4">
              <input value={newCategoryName} onChange={(e) => setNewCategoryName(e.target.value)} placeholder="Yeni kategori..." className="flex-grow bg-slate-50 border rounded-xl p-3 focus:outline-none focus:border-clinical-600" />
              <button onClick={handleAddCategory} className="bg-slate-900 text-white px-6 rounded-xl font-black">EKLE</button>
            </div>
            <div className="space-y-3">
              {categories.map(cat => (
                <div key={cat.id} className="bg-white px-6 py-4 rounded-xl border flex justify-between items-center group">
                  <span className="font-bold text-slate-700">{cat.name} {cat.is_system ? '(Sistem)' : ''}</span>
                  {!cat.is_system && <button onClick={() => handleDeleteCategory(cat.id)} className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"><Trash2 size={18} /></button>}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'site-settings' && (
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-black text-slate-900 mb-10">Site Görselleri</h1>
            <div className="grid grid-cols-2 gap-8">
              {[
                { label: 'Anasayfa Hero', key: 'hero_image' },
                { label: 'Anasayfa Hakkımızda', key: 'about_home_image' },
                { label: 'Hakkımızda Sayfası 1', key: 'about_page_image_1' },
                { label: 'Hakkımızda Sayfası 2', key: 'about_page_image_2' }
              ].map(s => (
                <div key={s.key} className="bg-white p-6 rounded-3xl border shadow-sm">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest block mb-4">{s.label}</label>
                  <div className="aspect-video bg-slate-100 rounded-xl overflow-hidden relative group border">
                    <img src={siteSettings[s.key]} className="w-full h-full object-cover" />
                    <label htmlFor={s.key} className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-all text-white font-black gap-2"><Upload size={24} /> DEĞİŞTİR</label>
                    <input type="file" id={s.key} className="hidden" onChange={(e) => handleImageUpload(e, s.key)} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {showForm && (
          <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm z-50 flex items-center justify-center p-6">
            <div className="bg-white rounded-[2.5rem] w-full max-w-2xl p-10 shadow-2xl relative max-h-[90vh] overflow-y-auto">
              <button onClick={() => setShowForm(false)} className="absolute top-8 right-8 text-slate-400"><X size={24} /></button>
              <h2 className="text-2xl font-black mb-8">{isEditing ? 'Düzenle' : 'Yeni Ürün'}</h2>
              <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">
                <input name="id" value={formData.id} onChange={handleInputChange} placeholder="Ürün ID" className="bg-slate-50 border rounded-xl p-4" disabled={!!isEditing} required />
                <input name="title" value={formData.title} onChange={handleInputChange} placeholder="Başlık" className="bg-slate-50 border rounded-xl p-4" required />
                
                <div className="col-span-2">
                   <label className="text-xs font-black text-slate-400 uppercase mb-4 block">Kategori Seçimi ve Sıralama</label>
                   <div className="space-y-3">
                     {categories.map(cat => {
                       const selectedCat = formData.category_ids.find(c => c.id === cat.id);
                       return (
                        <div key={cat.id} className="flex items-center gap-4 bg-slate-50 p-3 rounded-xl border border-slate-200">
                           <button type="button" onClick={() => handleCategoryToggle(cat.id)} className={`px-4 py-2 rounded-lg text-sm font-bold border transition-all flex-grow text-left ${selectedCat ? 'bg-clinical-600 border-clinical-600 text-white' : 'bg-white border-slate-200 text-slate-500'}`}>
                             {cat.name}
                           </button>
                           {selectedCat && (
                             <div className="flex items-center gap-2">
                               <label className="text-[10px] font-black text-slate-400 uppercase">Sıra:</label>
                               <input 
                                 type="number" 
                                 value={selectedCat.order} 
                                 onChange={(e) => handleOrderChange(cat.id, e.target.value)}
                                 className="w-16 p-2 rounded-lg border border-slate-200 text-center font-bold text-slate-700 focus:outline-none focus:border-clinical-600"
                               />
                             </div>
                           )}
                        </div>
                       );
                     })}
                   </div>
                </div>

                <textarea name="description" value={formData.description} onChange={handleInputChange} placeholder="Açıklama" className="col-span-2 bg-slate-50 border rounded-xl p-4 h-32" required />
                
                <div className="col-span-2 flex items-center gap-4 bg-slate-50 p-4 rounded-xl border">
                  <img src={formData.image} className="w-16 h-16 object-contain bg-white rounded-lg border" />
                  <div className="flex-grow">
                    <input type="file" onChange={handleImageUpload} className="hidden" id="p-img" />
                    <label htmlFor="p-img" className="bg-slate-200 px-4 py-2 rounded-lg font-bold text-sm cursor-pointer">Görsel Seç</label>
                  </div>
                </div>

                <button type="submit" className="col-span-2 bg-slate-900 text-white py-4 rounded-xl font-black uppercase tracking-widest">KAYDET</button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
