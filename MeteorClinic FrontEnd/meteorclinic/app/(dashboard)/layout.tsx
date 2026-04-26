import Sidebar from '@/components/Sidebar';
import ProtectedRoute from '@/components/ProtectedRoute';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute>
      <div className="flex h-screen bg-gray-50" dir="rtl">
        <Sidebar />
        <div className="flex-1 mr-64 overflow-auto flex flex-col">
          {children}
        </div>
      </div>
    </ProtectedRoute>
  );
}