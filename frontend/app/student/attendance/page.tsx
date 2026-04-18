import { useUser } from '@/lib/useUser';

export default function StudentAttendance() {
  const { user } = useUser();

  if (!user || user.role !== 'student') {
    return <div>Access Denied</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">My Attendance</h1>
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-semibold mb-4">Attendance Calendar</h2>
        <p>Calendar and records coming soon...</p>
      </div>
    </div>
  );
}

