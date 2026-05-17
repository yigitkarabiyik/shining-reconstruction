import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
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
  GripVertical,
  Inbox,
  Calendar,
  Phone,
  User as UserIcon,
  Tag
} from 'lucide-react';

const AdminDashboard = () => {
  const { token, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [leads, setLeads] = useState([]);
  const [siteSettings, setSiteSettings] = useState({});
  const [loading, setLoading] = useState(true);
  
  const [isEditing, setIsEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  
  const [formData, setFormData] = useState({
    id: '',
    title: '',
    category_ids: [],
    description: '',
    image: '',
    active: 1
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const headers = { 'Authorization': `Bearer ${token}` };
      const [prodRes, catRes, setRes, leadRes] = await Promise.all([
        fetch('/api/admin/products', { headers }),
        fetch('/api/categories'),
        fetch('/api/settings'),
        fetch('/api/admin/leads', { headers })
      ]);

      if (prodRes.ok) setProducts(await prodRes.json());
      if (catRes.ok) setCategories(await catRes.json());
      if (setRes.ok) setSiteSettings(await setRes.json());
      if (leadRes.ok) setLeads(await leadRes.json());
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
      if (exists) return { ...prev, category_ids: current.filter(c => c.id !== catId) };
      return { ...prev, category_ids: [...current, { id: catId, order: 0 }] };
    });
  };

  const onDragEnd = async (result, categoryId) => {
    if (!result.destination) return;

    const categoryProducts = products.filter(p => {
        const ids = p.category_data?.split(',').map(item => parseInt(item.split(':')[0])) || [];
        return ids.includes(categoryId);
    }).sort((a, b) => {
        const orderA = parseInt(a.category_data.split(',').find(s => s.startsWith(categoryId + ':')).split(':')[1]);
        const orderB = parseInt(b.category_data.split(',').find(s => s.startsWith(categoryId + ':')).split(':')[1]);
        return orderA - orderB;
    });

    const items = Array.from(categoryProducts);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    const updates = items.map((item, index) => ({
        id: item.id,
        order: index + 1
    }));

    try {
        const response = await fetch('/api/admin/products/reorder', {
            method: 'PATCH',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ category_id: categoryId, product_orders: updates })
        });
        if (response.ok) fetchData();
    } catch (err) {
        alert('Sıralama güncellenemedi');
    }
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
    const catArray = product.category_data ? product.category_data.split(',').map(item => {
        const [id, order] = item.split(':');
        return { id: parseInt(id), order: parseInt(order) };
    }) : [];

    setFormData({ ...product, category_ids: catArray });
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
      body: JSON.stringify({ ...product, active: product.active ? 0 : 1, category_ids: catArray })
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
    if (!window.confirm('Kategoriyi silmek istediğinize emin misiniz?')) return;
    const response = await fetch(`/api/admin/categories/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (response.ok) fetchData();
    else alert('Sistem kategorisi silinemez veya kategori kullanımda.');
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
    <div className="min-h-screen bg-slate-50 flex text-slate-900">
      <aside className="w-64 bg-slate-900 text-white p-6 flex flex-col fixed h-full z-20 shadow-2xl">
        <div className="flex items-center gap-3 mb-10 px-2">
          <LayoutDashboard className="text-clinical-500" />
          <span className="font-black text-xl tracking-tighter">IDEAL CMS</span>
        </div>
        <nav className="flex-grow space-y-2">
          <button onClick={() => setActiveTab('products')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${activeTab === 'products' ? 'bg-clinical-600 shadow-lg shadow-clinical-900/20' : 'hover:bg-white/5 text-slate-400'}`}>
            <Package size={20} /> Katalog & Sıra
          </button>
          <button onClick={() => setActiveTab('leads')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${activeTab === 'leads' ? 'bg-clinical-600 shadow-lg shadow-clinical-900/20' : 'hover:bg-white/5 text-slate-400'}`}>
            <Inbox size={20} /> Gelen Talepler
            {leads.length > 0 && <span className="ml-auto bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full">{leads.length}</span>}
          </button>
          <button onClick={() => setActiveTab('site-settings')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${activeTab === 'site-settings' ? 'bg-clinical-600 shadow-lg shadow-clinical-900/20' : 'hover:bg-white/5 text-slate-400'}`}>
            <SettingsIcon size={20} /> Site Ayarları
          </button>
        </nav>
        <button onClick={logout} className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-white font-bold transition-colors"><LogOut size={20} /> Güvenli Çıkış</button>
      </aside>

      <main className="flex-grow p-10 ml-64 bg-slate-50">
        {activeTab === 'products' && (
          <div className="max-w-5xl mx-auto">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h1 className="text-4xl font-black mb-2">Ürün Kataloğu</h1>
                <p className="text-slate-500 font-medium text-lg">Kategorileri yönetin ve ürünleri sürükleyerek sıralayın.</p>
              </div>
              <div className="flex items-center gap-4">
                  <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm flex gap-2">
                      <input value={newCategoryName} onChange={(e) => setNewCategoryName(e.target.value)} placeholder="Yeni kategori..." className="bg-slate-50 border-none rounded-xl px-4 py-2 focus:ring-2 ring-clinical-500 transition-all outline-none" />
                      <button onClick={handleAddCategory} className="bg-slate-900 text-white px-4 py-2 rounded-xl font-black text-sm uppercase tracking-wider">Kategori Ekle</button>
                  </div>
                  <button 
                    onClick={() => {
                        setIsEditing(null);
                        resetProductForm();
                        setShowForm(true);
                    }}
                    className="bg-clinical-600 hover:bg-clinical-500 text-white px-8 py-4 rounded-2xl font-black flex items-center gap-2 shadow-xl shadow-clinical-600/20 transition-all transform hover:-translate-y-1 active:scale-95"
                  >
                    <Plus size={24} /> ÜRÜN EKLE
                  </button>
              </div>
            </div>

            <div className="space-y-12">
              {categories.map((category) => {
                const categoryProducts = products.filter(p => {
                    const ids = p.category_data?.split(',').map(item => parseInt(item.split(':')[0])) || [];
                    return ids.includes(category.id);
                }).sort((a, b) => {
                    const orderA = parseInt(a.category_data.split(',').find(s => s.startsWith(category.id + ':')).split(':')[1]);
                    const orderB = parseInt(b.category_data.split(',').find(s => s.startsWith(category.id + ':')).split(':')[1]);
                    return orderA - orderB;
                });

                return (
                  <div key={category.id} className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
                    <div className="px-8 py-6 bg-slate-50/50 border-b border-slate-100 flex justify-between items-center">
                      <div className="flex items-center gap-4">
                         <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tight">{category.name}</h2>
                         <span className="bg-slate-200 text-slate-600 px-3 py-1 rounded-full text-xs font-black">{categoryProducts.length} ÜRÜN</span>
                      </div>
                      <div className="flex gap-2">
                        {!category.is_system && <button onClick={() => handleDeleteCategory(category.id)} className="p-2 text-slate-400 hover:text-red-500 transition-colors"><Trash2 size={20} /></button>}
                      </div>
                    </div>
                    
                    <div className="p-4">
                        <DragDropContext onDragEnd={(result) => onDragEnd(result, category.id)}>
                            <Droppable droppableId={`cat-${category.id}`}>
                                {(provided) => (
                                    <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-2">
                                        {categoryProducts.map((product, index) => (
                                            <Draggable key={`${category.id}-${product.id}`} draggableId={`${category.id}-${product.id}`} index={index}>
                                                {(provided, snapshot) => (
                                                    <div ref={provided.innerRef} {...provided.draggableProps} className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${snapshot.isDragging ? 'bg-white shadow-2xl border-clinical-500 scale-[1.02] z-50' : 'bg-white border-slate-100 hover:border-slate-200'}`}>
                                                        <div {...provided.dragHandleProps} className="text-slate-300 hover:text-slate-500 transition-colors cursor-grab active:cursor-grabbing"><GripVertical size={24} /></div>
                                                        <img src={product.image} className="w-14 h-14 object-contain bg-slate-50 rounded-xl p-1 border" />
                                                        <div className="flex-grow">
                                                            <div className="font-bold text-slate-900 leading-tight">{product.title}</div>
                                                            <div className="text-xs text-slate-400 font-medium">ID: {product.id}</div>
                                                        </div>
                                                        <div className="flex items-center gap-3">
                                                            <button onClick={() => toggleVisibility(product)} className={`px-4 py-2 rounded-xl text-xs font-black flex items-center gap-2 border transition-all ${product.active ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-slate-50 text-slate-400 border-slate-100'}`}>
                                                                {product.active ? <Eye size={14} /> : <EyeOff size={14} />} {product.active ? 'AKTİF' : 'GİZLİ'}
                                                            </button>
                                                            <button onClick={() => handleEdit(product)} className="p-3 text-slate-400 hover:text-clinical-600 hover:bg-clinical-50 rounded-xl transition-all"><Edit2 size={18} /></button>
                                                            <button onClick={() => handleDelete(product.id)} className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-xl transition-all"><Trash2 size={18} /></button>
                                                        </div>
                                                    </div>
                                                )}
                                            </Draggable>
                                        ))}
                                        {provided.placeholder}
                                        {categoryProducts.length === 0 && <div className="py-10 text-center text-slate-400 font-medium italic">Bu kategoride henüz ürün yok.</div>}
                                    </div>
                                )}
                            </Droppable>
                        </DragDropContext>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'leads' && (
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl font-black mb-2">Gelen Talepler (Leads)</h1>
            <p className="text-slate-500 font-medium text-lg mb-12">Sitedeki formlar üzerinden gelen tüm talepler.</p>
            
            <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b">
                        <tr>
                            <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase">Tarih</th>
                            <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase">Müşteri</th>
                            <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase">Telefon</th>
                            <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase">Bağlam (Ürün)</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {leads.map(lead => (
                            <tr key={lead.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-8 py-6">
                                    <div className="flex items-center gap-2 text-slate-500 font-medium">
                                        <Calendar size={14} />
                                        {new Date(lead.created_at).toLocaleDateString('tr-TR')} 
                                        <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded text-slate-400">{new Date(lead.created_at).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}</span>
                                    </div>
                                </td>
                                <td className="px-8 py-6">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-clinical-50 text-clinical-600 rounded-full flex items-center justify-center font-black">
                                            {lead.first_name?.[0]}{lead.last_name?.[0]}
                                        </div>
                                        <div>
                                            <div className="font-bold text-slate-900">{lead.first_name} {lead.last_name}</div>
                                            <div className="text-[10px] text-slate-400 uppercase font-black tracking-widest">{lead.source}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-8 py-6">
                                    <a href={`tel:${lead.phone}`} className="flex items-center gap-2 text-clinical-600 font-bold hover:underline">
                                        <Phone size={14} />
                                        {lead.phone}
                                    </a>
                                </td>
                                <td className="px-8 py-6">
                                    <div className="flex items-center gap-2 text-slate-700 font-bold bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 inline-flex">
                                        <Tag size={14} className="text-clinical-400" />
                                        {lead.product_context}
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {leads.length === 0 && (
                            <tr>
                                <td colSpan="4" className="px-8 py-20 text-center text-slate-400 italic">Henüz bir talep gelmedi.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
          </div>
        )}

        {activeTab === 'site-settings' && (
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-black mb-2">Site Görselleri</h1>
            <p className="text-slate-500 font-medium text-lg mb-12">Ana vitrin ve hakkımızda görsellerini buradan güncelleyin.</p>
            <div className="grid grid-cols-2 gap-8">
              {[
                { label: 'Anasayfa Hero', key: 'hero_image' },
                { label: 'Anasayfa Hakkımızda', key: 'about_home_image' },
                { label: 'Hakkımızda Sayfası 1', key: 'about_page_image_1' },
                { label: 'Hakkımızda Sayfası 2', key: 'about_page_image_2' }
              ].map(s => (
                <div key={s.key} className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm transition-all hover:shadow-md">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest block mb-6">{s.label}</label>
                  <div className="aspect-video bg-slate-100 rounded-3xl overflow-hidden relative group border border-slate-100">
                    <img src={siteSettings[s.key]} className="w-full h-full object-cover" />
                    <label htmlFor={s.key} className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-all text-white font-black gap-2 backdrop-blur-sm"><Upload size={32} /> GÖRSELİ DEĞİŞTİR</label>
                    <input type="file" id={s.key} className="hidden" onChange={(e) => handleImageUpload(e, s.key)} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {showForm && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-6">
            <div className="bg-white rounded-[3rem] w-full max-w-2xl p-12 shadow-2xl relative max-h-[90vh] overflow-y-auto">
              <button onClick={() => setShowForm(false)} className="absolute top-10 right-10 text-slate-400 hover:text-slate-900 transition-colors"><X size={32} /></button>
              <h2 className="text-3xl font-black mb-10 tracking-tight">{isEditing ? 'Ürünü Düzenle' : 'Yeni Ürün Ekle'}</h2>
              <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-8">
                <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase ml-1">Ürün ID (Benzersiz)</label>
                    <input name="id" value={formData.id} onChange={handleInputChange} placeholder="orn: aoralscan-3" className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 font-bold outline-none focus:ring-2 ring-clinical-500" disabled={!!isEditing} required />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase ml-1">Ürün Başlığı</label>
                    <input name="title" value={formData.title} onChange={handleInputChange} placeholder="Ürün adı" className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 font-bold outline-none focus:ring-2 ring-clinical-500" required />
                </div>
                
                <div className="col-span-2 bg-slate-50 p-6 rounded-[2rem] border border-slate-200">
                   <label className="text-xs font-black text-slate-400 uppercase mb-4 block ml-1">Kategoriler</label>
                   <div className="flex flex-wrap gap-3">
                     {categories.map(cat => {
                       const selected = formData.category_ids.find(c => c.id === cat.id);
                       return (
                        <button type="button" key={cat.id} onClick={() => handleCategoryToggle(cat.id)} className={`px-5 py-2.5 rounded-full text-sm font-black border transition-all ${selected ? 'bg-clinical-600 border-clinical-600 text-white shadow-lg shadow-clinical-600/20' : 'bg-white border-slate-200 text-slate-400 hover:border-slate-300'}`}>
                            {cat.name}
                        </button>
                       );
                     })}
                   </div>
                </div>

                <div className="col-span-2 space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase ml-1">Ürün Açıklaması</label>
                    <textarea name="description" value={formData.description} onChange={handleInputChange} placeholder="Detaylı açıklama..." className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 h-32 outline-none focus:ring-2 ring-clinical-500" required />
                </div>
                
                <div className="col-span-2 flex items-center gap-6 bg-slate-50 p-6 rounded-[2rem] border border-slate-200">
                  <div className="w-24 h-24 bg-white rounded-2xl border border-slate-200 p-2 overflow-hidden flex items-center justify-center">
                      <img src={formData.image} className="w-full h-full object-contain" />
                  </div>
                  <div className="flex-grow">
                    <input type="file" onChange={handleImageUpload} className="hidden" id="p-img" />
                    <label htmlFor="p-img" className="bg-slate-900 text-white px-6 py-3 rounded-xl font-black text-sm cursor-pointer shadow-lg hover:bg-slate-800 transition-all inline-block uppercase tracking-wider">Görsel Seç</label>
                    <p className="text-xs text-slate-400 mt-2 font-medium">PNG, JPG veya WEBP (Max 2MB)</p>
                  </div>
                </div>

                <button type="submit" className="col-span-2 bg-clinical-600 text-white py-5 rounded-2xl font-black uppercase tracking-[0.2em] shadow-2xl shadow-clinical-600/30 hover:bg-clinical-500 transition-all mt-4">DEĞİŞİKLİKLERİ KAYDET</button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
