import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center" dir="rtl">
      <div className="text-center">
        <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-12 h-12 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="text-6xl font-bold text-gray-800 mb-2">404</h1>
        <p className="text-gray-500 text-lg mb-8">الصفحة التي تبحث عنها غير موجودة</p>
        <Link href="/dashboard"
          className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3 rounded-2xl font-semibold transition-all shadow-lg shadow-emerald-500/30">
          العودة للرئيسية
        </Link>
      </div>
    </div>
  );
}