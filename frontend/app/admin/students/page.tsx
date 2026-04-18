import { useUser } from '@/lib/useUser';
import { useState } from 'react';

interface Student {
  id: number;
  name: string;
  email: string;
  class: string;
  phone: string;
  status: 'active' | 'inactive';
}

const mockStudents: Student[] = [
  { id: 1, name: 'Rahul Sharma', email: 'rahul@example.com', class: '10A', phone: '9876543210', status: 'active' },
  { id: 2, name: 'Priya Singh', email: 'priya@example.com', class: '9B', phone: '9876543211', status: 'active' },
  { id: 3, name: 'Amit Kumar', email: 'amit@example.com', class: '10B', phone: '9876543212', status: 'inactive' },
];

export default function AdminStudents() {
  const { user, loading } = useUser();
  const [students] = useState(mockStudents);
  const [showAddModal, setShowAddModal] = useState(false);

  if (loading) return <div>Loading...</div>;
  if (!user || user.role !== 'admin') return <div>Access Denied - Admin Only</div>;

  return (
    <div className="p-8 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold">Students ({students.length})</h1>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          Add Student
        </button>
      </div>
      <div className="bg-white rounded-xl shadow border overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="p-4 text-left font-semibold">Name</th>
              <th className="p-4 text-left font-semibold">Email</th>
              <th className="p-4 text-left font-semibold">Class</th>
              <th className="p-4 text-left font-semibold">Phone</th>
              <th className="p-4 text-left font-semibold">Status</th>
              <th className="p-4 text-left font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id} className="border-t hover:bg-muted/50">
                <td className="p-4 font-medium">{student.name}</td>
                <td className="p-4">{student.email}</td>
                <td className="p-4">{student.class}</td>
                <td className="p-4">{student.phone}</td>
                <td>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    student.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {student.status}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex gap-2">
                    <button className="text-blue-600 hover:underline text-sm">Edit</button>
                    <button className="text-red-600 hover:underline text-sm">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-xl max-w-md w-full mx-4 shadow-2xl">
            <h2 className="text-2xl font-bold mb-6">Add New Student</h2>
            <form className="space-y-4">
              <input type="text" placeholder="Name" className="w-full p-3 border rounded-lg" />
              <input type="email" placeholder="Email" className="w-full p-3 border rounded-lg" />
              <input type="text" placeholder="Class (e.g. 10A)" className="w-full p-3 border rounded-lg" />
              <input type="tel" placeholder="Phone" className="w-full p-3 border rounded-lg" />
              <div className="flex gap-4 pt-4">
                <button type="button" className="flex-1 bg-gray-300 p-3 rounded-lg hover:bg-gray-400">Cancel</button>
                <button type="submit" className="flex-1 bg-green-600 text-white p-3 rounded-lg hover:bg-green-700">Add Student</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

