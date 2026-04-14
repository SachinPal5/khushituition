'use client';

import Link from 'next/link';
import { Menu, Phone } from 'lucide-react';
import { useState } from 'react';

export default function PublicNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-navy text-white sticky top-[64px] z-50 shadow-lg"> {/* top after Announcement */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2 font-baloo text-2xl font-bold">
            <div className="w-10 h-10 bg-gold rounded-xl flex items-center justify-center text-2xl font-bold">K</div>
            Khushi Group Tuition
            <span className="text-gold text-sm ml-1">SINCE 2016</span>
          </Link>
          
          {/* Desktop links */}
<div className="hidden md:flex items-center gap-8">
            <Link href="/" className="hover:text-gold transition">Home</Link>
            <Link href="/ncert" className="hover:text-gold transition">NCERT Solutions</Link>
            <Link href="/important" className="hover:text-gold transition">Important Questions</Link>
            <Link href="/videos" className="hover:text-gold transition">Video Tutorials</Link>
            <Link href="/about" className="hover:text-gold transition">About</Link>
            <Link href="/contact" className="hover:text-gold transition">Contact</Link>
<Link href="/login" className="text-white hover:text-gold px-4 py-2 rounded-lg transition">Student Login</Link>
            <Link href="/admin/login" className="btn-gold">Admin Login</Link>
            <Link href="/contact" className="hidden md:block text-gold hover:bg-gold/20 px-4 py-2 rounded-lg transition ml-2">
              📞 99257 05444
            </Link>
          </div>
          
          {/* Mobile hamburger */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
      
      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-navy/95 backdrop-blur py-4">
          <div className="flex flex-col gap-4 px-4">
            <Link href="/" className="py-2 hover:text-gold" onClick={() => setIsOpen(false)}>Home</Link>
            <Link href="/ncert" className="py-2 hover:text-gold" onClick={() => setIsOpen(false)}>NCERT Solutions</Link>
            <Link href="/important" className="py-2 hover:text-gold" onClick={() => setIsOpen(false)}>Important Questions</Link>
            <Link href="/videos" className="py-2 hover:text-gold" onClick={() => setIsOpen(false)}>Video Tutorials</Link>
            <Link href="/about" className="py-2 hover:text-gold" onClick={() => setIsOpen(false)}>About</Link>
            <Link href="/contact" className="py-2 hover:text-gold" onClick={() => setIsOpen(false)}>Contact</Link>
            <div className="flex items-center gap-2 py-2 text-gold">
              <Phone className="w-4 h-4" />
              99257 05444
            </div>
            <Link href="/login" className="btn-gold w-fit self-start" onClick={() => setIsOpen(false)}>Student Login</Link>
            <Link href="/admin/login" className="text-gold hover:bg-gold px-4 py-2 rounded-lg transition-all w-fit self-start" onClick={() => setIsOpen(false)}>Admin Login</Link>
          </div>
        </div>
      )}
    </nav>
  );
}

