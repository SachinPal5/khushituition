 'use client';

import { useState } from 'react';
import api from '../../lib/api';
import PublicNavbar from '../../components/layout/PublicNavbar';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    parentName: '',
    class: 10,
    stream: '',
    subject: '',
    board: 'CBSE',
    medium: 'English',
    heardFrom: 'Google',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/enquiries', formData);
      setSuccess(true);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  if (success) {
    return (
      <main>
        <PublicNavbar />
        <div className="min-h-screen bg-gradient-to-br from-teal to-navy flex items-center justify-center px-4">
          <div className="bg-white/20 backdrop-blur-xl p-12 rounded-3xl text-white text-center max-w-md w-full">
            <div className="text-6xl mb-8">✅</div>
            <h1 className="text-baloo text-4xl font-bold mb-4">Thank You!</h1>
            <p className="text-xl mb-8">We&apos;ll call you within 24 hours.</p>
            <a href="/" className="btn-gold block py-4 text-lg">Browse NCERT</a>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen py-20 px-4">
      <PublicNavbar />
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Contact info */}
        <div className="space-y-8">
          <h1 className="text-baloo text-5xl font-bold text-navy leading-tight">Contact & Admissions</h1>
          <p className="text-xl text-gray-600">We respond within 24 hours.</p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4 p-6 bg-navy/5 rounded-2xl">
              <div className="w-12 h-12 bg-teal rounded-xl flex items-center justify-center">
                📍
              </div>
              <div>
                <div className="font-bold text-xl">3, Gokulnagar, Nr. Dharmbhumi Bunglows</div>
                <div>HIFI, Narol, Ahmedabad — 382405</div>
              </div>
            </div>
            <a href="tel:+919925705444" className="flex items-center gap-4 p-6 bg-gold text-navy rounded-2xl font-bold hover:shadow-xl transition-all card-hover block">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                📞
              </div>
              99257 05444
            </a>
            <a href="tel:+917096906366" className="flex items-center gap-4 p-6 bg-blue text-white rounded-2xl font-bold hover:shadow-xl transition-all card-hover block">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                📞
              </div>
              70969 06366
            </a>
            <a href="mailto:khushigrouptuition2016@gmail.com" className="flex items-center gap-4 p-6 bg-gray-100 rounded-2xl hover:shadow-xl transition-all card-hover block">
              <div className="w-12 h-12 bg-teal rounded-xl flex items-center justify-center text-white">
                ✉
              </div>
              khushigrouptuition2016@gmail.com
            </a>
          </div>
          
          <div className="p-6 bg-gold/20 rounded-2xl">
            <h3 className="text-xl font-bold mb-4">🎉 New Batches</h3>
            <p>Std 10 & 12 — 1st May 2026<br/>Free Vacation Batches available</p>
          </div>
        </div>

        {/* Right Form */}
        <div className="bg-white/50 backdrop-blur-xl p-8 rounded-3xl shadow-2xl">
          <h2 className="text-3xl font-bold text-navy mb-8 text-baloo">Admission Enquiry</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700">Student Name *</label>
              <input 
                required
                type="text" 
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal focus:border-transparent"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700">Phone *</label>
              <input 
                required
                type="tel" 
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal focus:border-transparent"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />
            </div>
            {/* More form fields */}
            <button 
              disabled={loading}
              type="submit" 
              className="w-full btn-gold text-lg py-4 font-bold"
            >
              {loading ? 'Sending...' : 'Send Enquiry →'}
            </button>
          </form>
        </div>
      </div>

      {/* Google Maps */}
      <div className="mt-20 px-4">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3665.228!2d72.602!3d22.987!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e8504!2sNarol%2C%20Ahmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1690000000000"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="rounded-3xl"
        />
      </div>
    </main>
  );
}

