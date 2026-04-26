'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { setAuth } from '@/lib/auth';
import { AuthResponse } from '@/lib/types';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '', password_confirmation: '', phone: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await api.post<AuthResponse>('/auth/register', form);
      setAuth(res.data.token, res.data.user);
      router.push('/dashboard');
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      setError(error.response?.data?.message || 'حدث خطأ، حاول مرة أخرى');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex" dir="rtl">
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700 flex-col items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
        <div className="relative z-10 text-center text-white">
          <div className="w-20 h-20 bg-white/20 backdrop-blur rounded-3xl flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold mb-3">MeteorClinic</h1>
          <p className="text-emerald-100 text-lg">انضم إلينا اليوم</p>
        </div>
      </div>
      <div className="w-full lg:w-1/2 bg-gray-50 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800">إنشاء حساب جديد</h2>
              <p className="text-gray-500 mt-1 text-sm">أدخل بياناتك للتسجيل</p>
            </div>
            {error && (
              <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-2xl">
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { label: 'الاسم الكامل', key: 'name', type: 'text', placeholder: 'الاسم الكامل' },
                { label: 'البريد الإلكتروني', key: 'email', type: 'email', placeholder: 'example@email.com' },
                { label: 'رقم الهاتف', key: 'phone', type: 'text', placeholder: '01xxxxxxxxx' },
                { label: 'كلمة المرور', key: 'password', type: 'password', placeholder: '••••••••' },
                { label: 'تأكيد كلمة المرور', key: 'password_confirmation', type: 'password', placeholder: '••••••••' },
              ].map((field) => (
                <div key={field.key}>
                  <label className="block text-gray-700 text-sm font-semibold mb-2">{field.label}</label>
                  <input type={field.type} value={form[field.key as keyof typeof form]}
                    onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                    placeholder={field.placeholder}
                    required={field.key !== 'phone'}
                    className="w-full bg-gray-50 border-2 border-gray-200 text-gray-800 placeholder-gray-400 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 focus:bg-white transition-all" />
                </div>
              ))}
              <button type="submit" disabled={loading}
                className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-300 text-white font-bold py-3.5 rounded-2xl transition-all text-sm shadow-lg shadow-emerald-500/30 mt-2">
                {loading ? 'جاري التسجيل...' : 'إنشاء الحساب'}
              </button>
            </form>
            <p className="text-center text-gray-500 text-sm mt-5">
              لديك حساب بالفعل؟ <a href="/login" className="text-emerald-600 hover:text-emerald-500 font-semibold">تسجيل الدخول</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}