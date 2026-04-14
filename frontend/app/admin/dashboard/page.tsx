'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { useUser } from '@/lib/useUser';
import { BarChart3, Users, Calendar, DollarSign, TrendingUp } from 'lucide-react';

interface Stats {
  totalStudents: number;
  todayAttendance: number;
  pendingFees: number;
  thisMonthFees: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
const user = useUser() as any;

  useEffect(() => {
    api.get('/dashboard/stats').then(res => {
      setStats(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex items-center justify-center min-h-screen">Loading dashboard...</div>;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-baloo font-bold text-navy mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome back, {user?.name}!</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-teal/10 rounded-xl">
              <Users className="w-6 h-6 text-teal" />
            </div>
            <div className="text-2xl font-bold text-navy">{stats?.totalStudents || 0}</div>
          </div>
          <h3 className="font-bold text-navy mb-1">Total Students</h3>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-gold/10 rounded-xl">
              <Calendar className="w-6 h-6 text-gold" />
            </div>
            <div className="text-2xl font-bold text-navy">{stats?.todayAttendance || 0}%</div>
          </div>
          <h3 className="font-bold text-navy mb-1">Today Attendance</h3>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-red/10 rounded-xl">
              <DollarSign className="w-6 h-6 text-red" />
            </div>
            <div className="text-2xl font-bold text-red">₹{stats?.pendingFees || 0}</div>
          </div>
          <h3 className="font-bold text-navy mb-1">Pending Fees</h3>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green/10 rounded-xl">
              <TrendingUp className="w-6 h-6 text-green" />
            </div>
            <div className="text-2xl font-bold text-green">₹{stats?.thisMonthFees || 0}</div>
          </div>
          <h3 className="font-bold text-navy mb-1">This Month Fees</h3>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-lg border">
          <h3 className="font-bold text-2xl text-navy mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            <a href="/admin/students/new" className="btn-gold p-4 rounded-xl text-center font-bold">+ New Student</a>
            <a href="/admin/attendance" className="bg-teal/10 text-teal border-2 border-teal p-4 rounded-xl text-center font-bold hover:bg-teal hover:text-white transition">Take Attendance</a>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-lg border">
          <h3 className="font-bold text-2xl text-navy mb-4">Recent Activity</h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <div className="w-2 h-2 bg-green rounded-full"></div>
              <span>New enquiry from Ravi Patel</span>
            </div>
            {/* More stubs */}
          </div>
        </div>
      </div>
    </div>
  );
}

