import React, { useEffect, useState } from 'react';
import { CAFE_CONFIG } from '../data/cafeData';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isLifting, setIsLifting] = useState(false);

  useEffect(() => {
    // If already seen in this session, complete immediately
    if (sessionStorage.getItem('kohi_preloader_seen')) {
      onComplete?.();
      return;
    }

    const startTime = Date.now();
    const duration = 500; // 0.5s crisp fill

    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const nextProgress = Math.min(Math.round((elapsed / duration) * 100), 100);
      setProgress(nextProgress);

      if (nextProgress >= 100) {
        clearInterval(timer);
        sessionStorage.setItem('kohi_preloader_seen', 'true');
        setTimeout(() => {
          setIsLifting(true);
          setTimeout(() => {
            onComplete?.();
          }, 400);
        }, 120);
      }
    }, 20);

    const handleKey = (e) => {
      if (e.key === 'Escape' || e.key === ' ') {
        clearInterval(timer);
        sessionStorage.setItem('kohi_preloader_seen', 'true');
        onComplete?.();
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      clearInterval(timer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [onComplete]);

  return (
    <div
      onClick={() => {
        sessionStorage.setItem('kohi_preloader_seen', 'true');
        onComplete?.();
      }}
      className={`fixed inset-0 z-[100000] cursor-pointer flex flex-col items-center justify-center bg-[#13110f] text-[#f4ede1] transition-transform duration-700 ease-[cubic-bezier(0.85,0,0.15,1)] ${
        isLifting ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div className="flex flex-col items-center gap-6 select-none">
        {/* Minimal Ceramic Cup Silhouette with liquid fill */}
        <div className="relative w-20 h-24 border-2 border-[#b8934f]/40 rounded-b-2xl rounded-t-sm flex items-end justify-center overflow-hidden p-1 shadow-2xl">
          {/* Coffee liquid fill level */}
          <div
            className="w-full bg-[#b8934f] transition-all duration-75 rounded-b-xl"
            style={{
              height: `${progress}%`,
              boxShadow: '0 0 15px rgba(184, 147, 79, 0.6)',
            }}
          />
          {/* Subtle handle */}
          <div className="absolute right-[-14px] top-6 w-4 h-9 border-2 border-[#b8934f]/40 rounded-r-xl" />
        </div>

        {/* Brand & Loading Meter */}
        <div className="flex flex-col items-center gap-1">
          <span className="font-serif tracking-[0.25em] text-sm uppercase text-[#f4ede1] font-semibold">
            {CAFE_CONFIG.name}
          </span>
          <span className="text-[10px] uppercase font-mono tracking-widest text-[#b8934f]">
            Extracting {progress}%
          </span>
        </div>
      </div>
    </div>
  );
}
