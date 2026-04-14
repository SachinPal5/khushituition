'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LogOut, Users, Calendar, DollarSign, BarChart3, FileText, BookOpen, Video, MessageCircle } from 'lucide-react';
import { logout } from '@/lib/auth';

export default function AdminSidebar() {
  const pathname = usePathname();

  const menuItems = [
    { href: '/admin/dashboard', icon: BarChart3, label: 'Dashboard' },
    { href: '/admin/students', icon: Users, label: 'Students' },
    { href: '/admin/attendance', icon: Calendar, label: 'Attendance' },
    { href: '/admin/fees', icon: DollarSign, label: 'Fees' },
    { href: '/admin/reports', icon: BarChart3, label: 'Reports' },
    { href: '/admin/materials', icon: BookOpen, label: 'Materials' },
    { href: '/admin/ncert', icon: BookOpen, label: 'NCERT' },
    { href: '/admin/enquiries', icon: MessageCircle, label: 'Enquiries' },
  ];

  return (
    <aside className="w-64 bg-navy text-white h-screen p-4 shadow-lg">
      <div className="font-baloo text-2xl font-bold mb-8 p-4 bg-gold/20 rounded-xl text-center">
        Admin Panel
      </div>
      <nav className="space-y-2">
        {menuItems.map(({ href, icon: Icon, label }) => (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
              pathname === href
                ? 'bg-gold text-navy font-bold shadow-gold'
                : 'hover:bg-white/10'
            }`}
          >
            <Icon className="w-5 h-5" />
            {label}
          </Link>
        ))}
      </nav>
      <div className="absolute bottom-4 w-full p-4">
        <button
          onClick={logout}
          className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-white/10 transition-all text-left"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </aside>
  );
}

