import { useUser } from '@/lib/useUser';

export default function StudentDashboard() {
  const { user } = useUser();

  if (!user || user.role !== 'student') {
    return <div>Access Denied</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Student Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Student stats: attendance %, fees due, materials */}
      </div>
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-semibold mb-4">Quick Links</h2>
        <p>Attendance, fees, materials coming soon...</p>
      </div>
    </div>
  );
}

