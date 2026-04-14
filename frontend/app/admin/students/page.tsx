'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import { Plus, Search, Edit3, Trash2 } from 'lucide-react';

interface Student {
  id: number;
  name: string;
  phone: string;
  email?: string;
  class: string;
  admissionDate: string;
  status: 'active' | 'inactive';
}

export default function StudentsList() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    api.get('/students').then(res => {
      setStudents(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.phone.includes(search)
  );

  if (loading) return <div className="p-8 text-center">Loading students...</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-baloo font-bold text-navy">Students</h1>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-xl w-64 focus:ring-2 focus:ring-gold focus:border-transparent"
              placeholder="Search students..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button className="btn-gold text-navy font-bold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center gap-2">
            <Plus className="w-4 h-4" />
            New Student
          </button>
        </div>
      </div>
      <div className="bg-white rounded-2xl shadow-lg border overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4 text-left font-bold text-navy">Name</th>
              <th className="p-4 text-left font-bold text-navy">Phone</th>
              <th className="p-4 text-left font-bold text-navy">Class</th>
              <th className="p-4 text-left font-bold text-navy">Status</th>
              <th className="p-4 text-left font-bold text-navy">Admission</th>
              <th className="p-4 text-right font-bold text-navy">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map(student => (
              <tr key={student.id} className="border-t hover:bg-gray-50">
                <td className="p-4 font-medium text-navy">{student.name}</td>
                <td className="p-4">{student.phone}</td>
                <td className="p-4">{student.class}</td>
                <td>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    student.status === 'active' ? 'bg-green/10 text-green' : 'bg-red/10 text-red'
                  }`}>
                    {student.status}
                  </span>
                </td>
                <td className="p-4 text-gray-600">{new Date(student.admissionDate).toLocaleDateString()}</td>
                <td className="p-4">
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors hover:text-red-600">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredStudents.length === 0 && (
              <tr>
                <td colSpan={6} className="p-12 text-center text-gray-500">
                  No students found. <button className="text-teal font-medium hover:underline p-0 h-auto bg-transparent border-none cursor-pointer">Add first student</button>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

