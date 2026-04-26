'use client';
import { useEffect, useState } from 'react';
import { getUser } from '@/lib/auth';
import { User } from '@/lib/types';
import api from '@/lib/api';
import Navbar from '@/components/Navbar';

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [stats, setStats] = useState({ doctors: 0, appointments: 0, services: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = () => setUser(getUser());
    loadUser();
    const fetchStats = async () => {
      try {
        const [doctors, services] = await Promise.all([api.get('/doctors'), api.get('/services')]);
        setStats({ doctors: doctors.data.length, appointments: 0, services: services.data.length });
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const cards = [
    { title: 'إجمالي الأطباء', value: stats.doctors, sub: 'طبيب مسجل', color: 'emerald', icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
    )},
    { title: 'المواعيد', value: stats.appointments, sub: 'موعد اليوم', color: 'blue', icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
    )},
    { title: 'الخدمات', value: stats.services, sub: 'خدمة متاحة', color: 'violet', icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
    )},
  ];

  const colorMap: Record<string, { bg: string; text: string; icon: string; bar: string }> = {
    emerald: { bg: 'bg-emerald-50', text: 'text-emerald-700', icon: 'text-emerald-600', bar: 'bg-emerald-500' },
    blue: { bg: 'bg-blue-50', text: 'text-blue-700', icon: 'text-blue-600', bar: 'bg-blue-500' },
    violet: { bg: 'bg-violet-50', text: 'text-violet-700', icon: 'text-violet-600', bar: 'bg-violet-500' },
  };

  return (
    <div className="flex flex-col flex-1">
      <Navbar title="الرئيسية" subtitle={user ? `مرحباً، ${user.name}` : 'مرحباً'} />
      <div className="flex-1 p-8">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-3 gap-6 mb-8">
              {cards.map((card) => {
                const c = colorMap[card.color];
                return (
                  <div key={card.title} className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 ${c.bg} rounded-2xl flex items-center justify-center ${c.icon}`}>
                        {card.icon}
                      </div>
                    </div>
                    <p className="text-gray-500 text-sm mb-1">{card.title}</p>
                    <p className={`text-3xl font-bold ${c.text}`}>{card.value}</p>
                    <p className="text-gray-400 text-xs mt-1">{card.sub}</p>
                    <div className="mt-4 h-1 bg-gray-100 rounded-full">
                      <div className={`h-1 ${c.bar} rounded-full`} style={{ width: '60%' }} />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
              <h3 className="text-gray-800 font-bold mb-4">نظرة عامة</h3>
              <p className="text-gray-500 text-sm">مرحباً بك في نظام MeteorClinic. استخدم القائمة الجانبية للتنقل بين الأقسام.</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}