import { useUser } from '@/lib/useUser';

export default function EnquiriesPage() {
  const { user } = useUser();

  if (!user || user.role !== 'admin') {
    return <div>Access Denied</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Enquiries</h1>
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-semibold mb-4">Parent Enquiries</h2>
        <p>List and responses coming soon...</p>
      </div>
    </div>
  );
}

