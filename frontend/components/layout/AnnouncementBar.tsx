'use client';

import { X } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-gradient-to-r from-gold to-amber text-navy py-3 px-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="font-bold">🎉 New Batches for Std 10 & 12 starting 1st May!</span>
        <span>Free Vacation Batches. Call 99257 05444</span>
      </div>
      <button 
        onClick={() => setIsVisible(false)}
        className="hover:bg-white/20 rounded-full p-1 transition-all"
        aria-label="Dismiss"
      >
        <X className="w-5 h-5" />
      </button>
    </div>
  );
}

