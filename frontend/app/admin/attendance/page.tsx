import { useUser } from '@/lib/useUser';
import type { Student, AttendanceRecord } from '@/types';

const mockAttendance: AttendanceRecord[] = [
  { id: 1, studentId: 1, date: '2024-10-01', present: true },
  { id: 2, studentId: 2, date: '2024-10-01', present: true },
  { id: 3, studentId: 3, date: '2024-10-01', present: false },
];

export default function AdminAttendance() {
  const { user, loading } = useUser();

  if (loading) return <div>Loading...</div>;
  if (!user || user.role !== 'admin') return <div>Access Denied</div>;

  return (
    <div className="p-8 space-y-6">
      <h1 className="text-4xl font-bold">Attendance</h1>
      <div className="bg-white rounded-xl shadow border overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="p-4 text-left font-semibold">Student</th>
              <th className="p-4 text-left font-semibold">Date</th>
              <th className="p-4 text-left font-semibold">Status</th>
              <th className="p-4 text-left font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockAttendance.map((record) => (
              <tr key={record.id} className="border-t hover:bg-muted/50">
                <td className="p-4">Student {record.studentId}</td>
                <td className="p-4">{record.date}</td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    record.present ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {record.present ? 'Present' : 'Absent'}
                  </span>
                </td>
                <td className="p-4">
                  <button className="text-blue-600 hover:underline text-sm">Mark</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

