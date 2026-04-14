'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useUser } from '@/lib/useUser';
import api from '@/lib/api';
import { Loader2, LogIn, UserPlus, Mail, Lock, Phone } from 'lucide-react';

export default function StudentLogin() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const savedUser = useUser();
  const [formData, setFormData] = useState({
    identifier: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (savedUser) {
      router.push((savedUser as any).role === 'admin' ? '/admin/dashboard' : '/student/dashboard');
    }
  }, [savedUser, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data } = await api.post('/auth/login', formData);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      router.push(data.user.role === 'admin' ? '/admin/dashboard' : '/student/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  if (savedUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal to-navy">
        <div className="text-center p-12 bg-white rounded-3xl shadow-2xl">
          <Loader2 className="w-16 h-16 mx-auto mb-8 text-teal animate-spin" />
          <h2 className="text-2xl font-bold text-navy">Redirecting to Student Portal</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal via-blue-900 to-navy flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/30 p-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-baloo font-bold bg-gradient-to-r from-navy to-teal bg-clip-text text-transparent mb-4">
            Student Portal
          </h1>
          <p className="text-gray-700 font-medium">Access your learning dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-navy mb-4 flex items-center gap-2">
              📱 Phone or Email
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                name="identifier"
                type="text"
                placeholder="phone@example.com or +919123456789"
                value={formData.identifier}
                onChange={handleChange}
                className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-200 focus:border-teal focus:ring-4 ring-teal-200/50 transition-all shadow-sm"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-navy mb-4 flex items-center gap-2">
              🔐 Password
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                name="password"
                type="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-200 focus:border-teal focus:ring-4 ring-teal-200/50 transition-all shadow-sm"
                required
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-4">
              <p className="text-red-700 font-medium text-center flex items-center justify-center gap-2">
                ⚠️ {error}
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-teal to-emerald-600 text-white font-bold py-5 rounded-2xl text-xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 uppercase tracking-wide disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                Signing In...
              </>
            ) : (
              <>
                <LogIn className="w-6 h-6" />
                Student Login
              </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-200 text-center">
          <p className="text-sm text-gray-600">
            Admin access? <button type="button" onClick={() => router.push('/admin/login')} className="font-bold text-teal hover:text-teal-600 underline-offset-2 transition-colors">Admin Login →</button>
          </p>
        </div>
      </div>
    </div>
  );
}

