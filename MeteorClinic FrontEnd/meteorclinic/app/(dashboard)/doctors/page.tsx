'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Doctor } from '@/lib/types';
import Navbar from '@/components/Navbar';
import { getUser } from '@/lib/auth';

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', password: '', specialization: '',
    bio: '', consultation_fee: '', is_available: true,
  });
  const [user, setUser] = useState<ReturnType<typeof getUser>>(null);

  useEffect(() => {
    const loadUser = () => setUser(getUser());
    loadUser();
  }, []);

  const fetchDoctors = () => {
    api.get('/doctors').then(res => { setDoctors(res.data); setLoading(false); });
  };

  useEffect(() => { fetchDoctors(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await api.post('/doctors', { ...form, consultation_fee: Number(form.consultation_fee) });
      setShowForm(false);
      setForm({ name: '', email: '', password: '', specialization: '', bio: '', consultation_fee: '', is_available: true });
      fetchDoctors();
    } catch (err: unknown) {
      const e = err as { response?: { data?: { message?: string } } };
      setError(e.response?.data?.message || 'حدث خطأ');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col flex-1">
      <Navbar title="الأطباء" subtitle="قائمة الأطباء المسجلين" />
      <div className="flex-1 p-8">

        {user?.role === 'admin' && (
          <div className="flex justify-end mb-6">
            <button onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all shadow-lg shadow-emerald-500/30">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              إضافة طبيب
            </button>
          </div>
        )}

        {showForm && (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 mb-6">
            <h2 className="text-gray-800 font-bold mb-5 text-lg">إضافة طبيب جديد</h2>
            {error && <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-2xl text-red-600 text-sm">{error}</div>}
            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
              {[
                { label: 'الاسم', key: 'name', type: 'text', placeholder: 'اسم الطبيب' },
                { label: 'البريد الإلكتروني', key: 'email', type: 'email', placeholder: 'doctor@email.com' },
                { label: 'كلمة المرور', key: 'password', type: 'password', placeholder: '••••••••' },
                { label: 'التخصص', key: 'specialization', type: 'text', placeholder: 'مثال: طب عام' },
                { label: 'رسوم الكشف (ج.م)', key: 'consultation_fee', type: 'number', placeholder: '200' },
              ].map(field => (
                <div key={field.key}>
                  <label className="block text-gray-700 text-sm font-semibold mb-2">{field.label}</label>
                  <input type={field.type}
                    value={form[field.key as keyof typeof form] as string}
                    onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                    placeholder={field.placeholder} required
                    className="w-full bg-gray-50 border-2 border-gray-200 text-gray-800 placeholder-gray-400 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition-all" />
                </div>
              ))}
              <div>
                <label className="block text-gray-700 text-sm font-semibold mb-2">نبذة عن الطبيب</label>
                <input type="text" value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} placeholder="نبذة مختصرة..."
                  className="w-full bg-gray-50 border-2 border-gray-200 text-gray-800 placeholder-gray-400 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition-all" />
              </div>
              <div className="col-span-2 flex items-center gap-3 flex-row-reverse justify-end">
                <label className="text-gray-700 text-sm font-semibold">متاح للحجز</label>
                <button type="button" onClick={() => setForm({ ...form, is_available: !form.is_available })}
                  className={`w-12 h-6 rounded-full transition-all ${form.is_available ? 'bg-emerald-500' : 'bg-gray-300'} relative`}>
                  <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all ${form.is_available ? 'left-6' : 'left-0.5'}`} />
                </button>
              </div>
              <div className="col-span-2 flex gap-3 justify-end">
                <button type="button" onClick={() => setShowForm(false)}
                  className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-2xl text-sm font-semibold">إلغاء</button>
                <button type="submit" disabled={submitting}
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-300 text-white rounded-2xl text-sm font-semibold">
                  {submitting ? 'جاري الحفظ...' : 'إضافة الطبيب'}
                </button>
              </div>
            </form>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : doctors.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-gray-100">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <p className="text-gray-500 mb-2">لا يوجد أطباء حالياً</p>
            <p className="text-gray-400 text-sm">اضغط على زر إضافة طبيب لإضافة أول طبيب</p>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-6">
            {doctors.map(doctor => (
              <div key={doctor.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-emerald-500/20">
                    {doctor.user?.name?.charAt(0)}
                  </div>
                  <div>
                    <p className="text-gray-800 font-bold">{doctor.user?.name}</p>
                    <p className="text-emerald-600 text-sm font-medium">{doctor.specialization}</p>
                  </div>
                </div>
                {doctor.bio && <p className="text-gray-500 text-sm mb-4 leading-relaxed">{doctor.bio}</p>}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${doctor.is_available ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'}`}>
                    {doctor.is_available ? '● متاح' : '● غير متاح'}
                  </span>
                  <p className="text-gray-800 font-bold">{doctor.consultation_fee} <span className="text-gray-400 font-normal text-xs">ج.م</span></p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}