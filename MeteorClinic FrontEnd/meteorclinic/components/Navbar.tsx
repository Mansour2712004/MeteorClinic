'use client';
import { useState, useEffect } from 'react';
import { getUser } from '@/lib/auth';
import { User } from '@/lib/types';

interface NavbarProps {
  title: string;
  subtitle?: string;
}

export default function Navbar({ title, subtitle }: NavbarProps) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    setUser(getUser());
  }, []);

  return (
    <div className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between" dir="rtl">
      <div>
        <h1 className="text-gray-800 text-xl font-bold">{title}</h1>
        {subtitle && <p className="text-gray-500 text-sm mt-0.5">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-gray-800 text-sm font-semibold">{user?.name ?? ''}</p>
          <p className="text-gray-400 text-xs">
            {user?.role === 'admin' ? 'مدير النظام' : user?.role === 'doctor' ? 'طبيب' : 'مريض'}
          </p>
        </div>
        <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-emerald-500/30">
          {user?.name?.charAt(0) ?? ''}
        </div>
      </div>
    </div>
  );
}