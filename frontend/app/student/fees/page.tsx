import { useUser } from '@/lib/useUser';

export default function StudentFees() {
  const { user } = useUser();

  if (!user || user.role !== 'student') {
    return <div>Access Denied</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">My Fees</h1>
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-semibold mb-4">Fee Status & Payments</h2>
        <p>Payment history and pay button coming soon...</p>
      </div>
    </div>
  );
}

