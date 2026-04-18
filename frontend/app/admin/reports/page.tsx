import { useUser } from '@/lib/useUser';

export default function ReportsPage() {
  const { user } = useUser();

  if (!user || user.role !== 'admin') {
    return <div>Access Denied</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Reports</h1>
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-semibold mb-4">Generate Reports</h2>
        <p>Attendance, fees, progress reports coming soon...</p>
      </div>
    </div>
  );
}

