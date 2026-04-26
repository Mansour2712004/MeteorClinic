'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Service } from '@/lib/types';
import Navbar from '@/components/Navbar';
import { getUser } from '@/lib/auth';

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: '', description: '', price: '', duration: '', is_active: true });
  
  const [user, setUser] = useState<ReturnType<typeof getUser>>(null);

  useEffect(() => {
    const loadUser = () => setUser(getUser());
    loadUser();
  }, []);

  const fetchServices = () => {
    api.get('/services').then(res => { setServices(res.data); setLoading(false); });
  };

  useEffect(() => { fetchServices(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await api.post('/services', { ...form, price: Number(form.price) });
      setShowForm(false);
      setForm({ name: '', description: '', price: '', duration: '', is_active: true });
      fetchServices();
    } catch (err: unknown) {
      const e = err as { response?: { data?: { message?: string } } };
      setError(e.response?.data?.message || 'حدث خطأ');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col flex-1">
      <Navbar title="الخدمات" subtitle="خدمات العيادة المتاحة" />
      <div className="flex-1 p-8">

        {user?.role === 'admin' && (
          <div className="flex justify-end mb-6">
            <button onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all shadow-lg shadow-emerald-500/30">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              إضافة خدمة
            </button>
          </div>
        )}

        {showForm && (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 mb-6">
            <h2 className="text-gray-800 font-bold mb-5 text-lg">إضافة خدمة جديدة</h2>
            {error && <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-2xl text-red-600 text-sm">{error}</div>}
            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 text-sm font-semibold mb-2">اسم الخدمة</label>
                <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="مثال: كشف عام" required
                  className="w-full bg-gray-50 border-2 border-gray-200 text-gray-800 placeholder-gray-400 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition-all" />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-semibold mb-2">السعر (ج.م)</label>
                <input type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} placeholder="150" required
                  className="w-full bg-gray-50 border-2 border-gray-200 text-gray-800 placeholder-gray-400 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition-all" />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-semibold mb-2">المدة</label>
                <input type="text" value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })} placeholder="30 دقيقة"
                  className="w-full bg-gray-50 border-2 border-gray-200 text-gray-800 placeholder-gray-400 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition-all" />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-semibold mb-2">الوصف</label>
                <input type="text" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="وصف مختصر للخدمة"
                  className="w-full bg-gray-50 border-2 border-gray-200 text-gray-800 placeholder-gray-400 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition-all" />
              </div>
              <div className="col-span-2 flex items-center gap-3 flex-row-reverse justify-end">
                <label className="text-gray-700 text-sm font-semibold">متاحة</label>
                <button type="button" onClick={() => setForm({ ...form, is_active: !form.is_active })}
                  className={`w-12 h-6 rounded-full transition-all ${form.is_active ? 'bg-emerald-500' : 'bg-gray-300'} relative`}>
                  <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all ${form.is_active ? 'left-6' : 'left-0.5'}`} />
                </button>
              </div>
              <div className="col-span-2 flex gap-3 justify-end">
                <button type="button" onClick={() => setShowForm(false)}
                  className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-2xl text-sm font-semibold">إلغاء</button>
                <button type="submit" disabled={submitting}
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-300 text-white rounded-2xl text-sm font-semibold">
                  {submitting ? 'جاري الحفظ...' : 'إضافة الخدمة'}
                </button>
              </div>
            </form>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : services.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-gray-100">
            <p className="text-gray-500">لا توجد خدمات حالياً</p>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-6">
            {services.map(service => (
              <div key={service.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all p-6">
                <div className="flex items-start justify-between mb-3">
                  <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${service.is_active ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'}`}>
                    {service.is_active ? '● متاح' : '● غير متاح'}
                  </span>
                  <div className="w-10 h-10 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-gray-800 font-bold text-lg mb-2">{service.name}</h3>
                {service.description && <p className="text-gray-500 text-sm leading-relaxed mb-4">{service.description}</p>}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <p className="text-emerald-600 font-bold text-lg">{service.price} <span className="text-gray-400 font-normal text-xs">ج.م</span></p>
                  {service.duration && <p className="text-gray-400 text-sm bg-gray-50 px-3 py-1 rounded-full">{service.duration}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}