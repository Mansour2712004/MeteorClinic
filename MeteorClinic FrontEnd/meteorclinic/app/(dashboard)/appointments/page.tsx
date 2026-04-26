'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Appointment, Doctor, Service } from '@/lib/types';
import Navbar from '@/components/Navbar';
import { getUser } from '@/lib/auth';

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [actionLoading, setActionLoading] = useState<number | null>(null);
  const [user, setUser] = useState<ReturnType<typeof getUser>>(null);
  const [form, setForm] = useState({
    doctor_id: '', service_id: '', appointment_date: '', appointment_time: '', notes: ''
  });

  useEffect(() => {
    const loadUser = () => setUser(getUser());
    loadUser();
  }, []);

  const fetchData = async () => {
    try {
      const [appts, docs, svcs] = await Promise.all([
        api.get('/appointments'),
        api.get('/doctors'),
        api.get('/services'),
      ]);
      setAppointments(appts.data);
      setDoctors(docs.data);
      setServices(svcs.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await api.post('/appointments', form);
      setShowForm(false);
      setForm({ doctor_id: '', service_id: '', appointment_date: '', appointment_time: '', notes: '' });
      fetchData();
    } catch (err: unknown) {
      const e = err as { response?: { data?: { message?: string } } };
      setError(e.response?.data?.message || 'حدث خطأ');
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatus = async (id: number, status: string) => {
    setActionLoading(id);
    try {
      await api.patch(`/appointments/${id}/status`, { status });
      fetchData();
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('هل أنت متأكد من حذف هذا الموعد؟')) return;
    setActionLoading(id);
    try {
      await api.delete(`/appointments/${id}`);
      fetchData();
    } finally {
      setActionLoading(null);
    }
  };

  const statusConfig: Record<string, { label: string; className: string }> = {
    pending:   { label: 'في الانتظار', className: 'bg-amber-50 text-amber-700 border border-amber-200' },
    confirmed: { label: 'مؤكد',        className: 'bg-emerald-50 text-emerald-700 border border-emerald-200' },
    cancelled: { label: 'ملغي',        className: 'bg-red-50 text-red-600 border border-red-200' },
    completed: { label: 'مكتمل',       className: 'bg-blue-50 text-blue-700 border border-blue-200' },
  };

  return (
    <div className="flex flex-col flex-1">
      <Navbar title="المواعيد" subtitle="إدارة مواعيد المرضى" />
      <div className="flex-1 p-8">

        {/* زرار حجز موعد */}
        <div className="flex justify-end mb-6">
          <button onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all shadow-lg shadow-emerald-500/30">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            موعد جديد
          </button>
        </div>

        {/* فورم الحجز */}
        {showForm && (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 mb-6">
            <h2 className="text-gray-800 font-bold mb-5 text-lg">حجز موعد جديد</h2>
            {error && <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-2xl text-red-600 text-sm">{error}</div>}
            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 text-sm font-semibold mb-2">الطبيب</label>
                <select value={form.doctor_id} onChange={e => setForm({ ...form, doctor_id: e.target.value })} required
                  className="w-full bg-gray-50 border-2 border-gray-200 text-gray-800 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition-all">
                  <option value="">اختر الطبيب</option>
                  {doctors.map(d => <option key={d.id} value={d.id}>{d.user?.name} - {d.specialization}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-semibold mb-2">الخدمة (اختياري)</label>
                <select value={form.service_id} onChange={e => setForm({ ...form, service_id: e.target.value })}
                  className="w-full bg-gray-50 border-2 border-gray-200 text-gray-800 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition-all">
                  <option value="">بدون خدمة محددة</option>
                  {services.filter(s => s.is_active).map(s => <option key={s.id} value={s.id}>{s.name} - {s.price} ج.م</option>)}
                </select>
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-semibold mb-2">التاريخ</label>
                <input type="date" value={form.appointment_date} onChange={e => setForm({ ...form, appointment_date: e.target.value })} required
                  className="w-full bg-gray-50 border-2 border-gray-200 text-gray-800 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition-all" />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-semibold mb-2">الوقت</label>
                <input type="time" value={form.appointment_time} onChange={e => setForm({ ...form, appointment_time: e.target.value })} required
                  className="w-full bg-gray-50 border-2 border-gray-200 text-gray-800 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition-all" />
              </div>
              <div className="col-span-2">
                <label className="block text-gray-700 text-sm font-semibold mb-2">ملاحظات</label>
                <input type="text" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="أي ملاحظات إضافية..."
                  className="w-full bg-gray-50 border-2 border-gray-200 text-gray-800 placeholder-gray-400 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition-all" />
              </div>
              <div className="col-span-2 flex gap-3 justify-end">
                <button type="button" onClick={() => setShowForm(false)}
                  className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-2xl text-sm font-semibold">إلغاء</button>
                <button type="submit" disabled={submitting}
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-300 text-white rounded-2xl text-sm font-semibold">
                  {submitting ? 'جاري الحفظ...' : 'حجز الموعد'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* قائمة المواعيد */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : appointments.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-gray-100">
            <p className="text-gray-500">لا توجد مواعيد حالياً</p>
          </div>
        ) : (
          <div className="space-y-4">
            {appointments.map(appt => {
              const s = statusConfig[appt.status] || { label: appt.status, className: 'bg-gray-50 text-gray-600 border border-gray-200' };
              const isLoading = actionLoading === appt.id;
              return (
                <div key={appt.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5">
                  <div className="flex items-center justify-between flex-row-reverse">

                    {/* معلومات الموعد */}
                    <div className="flex items-center gap-6 flex-row-reverse">
                      <div className="text-right">
                        <p className="text-gray-800 font-bold">{appt.doctor?.user?.name}</p>
                        <p className="text-emerald-600 text-sm">{appt.doctor?.specialization}</p>
                      </div>
                      <div className="w-px h-10 bg-gray-200" />
                      <div className="text-right">
                        <p className="text-gray-500 text-xs mb-0.5">المريض</p>
                        <p className="text-gray-700 font-medium text-sm">{appt.patient?.name}</p>
                      </div>
                      <div className="w-px h-10 bg-gray-200" />
                      <div className="text-right">
                        <p className="text-gray-500 text-xs mb-0.5">الخدمة</p>
                        <p className="text-gray-700 font-medium text-sm">{(appt as {service?: {name: string}}).service?.name || 'غير محدد'}</p>
                      </div>
                      <div className="w-px h-10 bg-gray-200" />
                      <div className="text-right">
                        <p className="text-gray-500 text-xs mb-0.5">الموعد</p>
                        <p className="text-gray-700 font-medium text-sm">{appt.appointment_date} - {appt.appointment_time}</p>
                      </div>
                    </div>

                    {/* الحالة والأزرار */}
                    <div className="flex items-center gap-3">
                      {/* أزرار الأدمن للمواعيد في الانتظار */}
                      {user?.role === 'admin' && (
                        <>
                          <button
                            onClick={() => handleStatus(appt.id, 'completed')}
                            disabled={isLoading}
                            title="تأكيد حضور المريض"
                            className="w-9 h-9 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center transition-all disabled:opacity-50">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                            </svg>
                          </button>
                          <button
                            onClick={() => handleStatus(appt.id, 'cancelled')}
                            disabled={isLoading}
                            title="إلغاء الموعد (غياب)"
                            className="w-9 h-9 bg-amber-50 hover:bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center transition-all disabled:opacity-50">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                          <button
                            onClick={() => handleDelete(appt.id)}
                            disabled={isLoading}
                            title="حذف الموعد"
                            className="w-9 h-9 bg-red-50 hover:bg-red-100 text-red-500 rounded-xl flex items-center justify-center transition-all disabled:opacity-50">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </>
                      )}
                      <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${s.className}`}>
                        {s.label}
                      </span>
                    </div>
                  </div>

                  {/* ملاحظات */}
                  {appt.notes && (
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <p className="text-gray-400 text-xs text-right">ملاحظات: {appt.notes}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}