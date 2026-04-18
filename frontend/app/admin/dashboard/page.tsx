import { useUser } from '@/lib/useUser';
import { StatsCard } from '@/components/ui/StatsCard'; // Assume exists

const mockStats = {
  totalStudents: 24,
  todayAttendance: 22,
  pendingFees: 3,
  newEnquiries: 5,
};

export default function AdminDashboard() {
  const { user, loading } = useUser();

  if (loading) return <div>Loading...</div>;
  if (!user || user.role !== 'admin') return <div>Access Denied - Admin Only</div>;

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, {user.name || user.email}!</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Total Students" value={mockStats.totalStudents.toString()} trend="12%" />
        <StatsCard title="Today Attendance" value={mockStats.todayAttendance.toString()} trend="95%" />
        <StatsCard title="Pending Fees" value={mockStats.pendingFees.toString()} trend="-2%" />
        <StatsCard title="New Enquiries" value={mockStats.newEnquiries.toString()} trend="20%" />
      </div>
    </div>
  );
}

