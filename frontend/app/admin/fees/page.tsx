import { useUser } from '@/lib/useUser';

export default function FeesPage() {
  const { user } = useUser();

  if (!user || user.role !== 'admin') {
    return <div>Access Denied</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Fees Management</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Stats cards stub */}
      </div>
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-semibold mb-4">Fee Records</h2>
        <p>Table and payment forms coming soon...</p>
      </div>
    </div>
  );
}

