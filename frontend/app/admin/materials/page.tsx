import { useUser } from '@/lib/useUser';

export default function MaterialsPage() {
  const { user } = useUser();

  if (!user || user.role !== 'admin') {
    return <div>Access Denied</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Study Materials</h1>
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-semibold mb-4">Upload & Manage Materials</h2>
        <p>Upload forms and list coming soon...</p>
      </div>
    </div>
  );
}

