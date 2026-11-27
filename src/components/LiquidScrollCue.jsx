import React, { useEffect, useState } from 'react';

export default function LiquidScrollCue() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const current = Math.min(Math.max(window.scrollY / totalScroll, 0), 1);
        setScrollProgress(current);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isScrolled = scrollProgress > 0.05;

  return (
    <div
      aria-label="Scroll Progress Indicator"
      className="fixed bottom-6 right-6 z-40 flex flex-col items-center select-none pointer-events-auto"
    >
      <div
        className={`liquid-glass rounded-full transition-all duration-700 flex items-center justify-center relative overflow-hidden ${
          isScrolled
            ? 'w-11 h-11 border-[#b8934f]/40 shadow-xl'
            : 'w-7 h-16 border-white/25 shadow-lg'
        }`}
      >
        {!isScrolled ? (
          /* Gooey Liquid Droplet Capsule */
          <div className="relative w-full h-full flex flex-col items-center justify-start pt-2 overflow-hidden">
            <div
              className="w-2.5 h-2.5 rounded-full bg-[#b8934f] animate-liquidDrip"
              style={{
                filter: "url('#gooey')",
                boxShadow: "0 0 10px rgba(184, 147, 79, 0.6)"
              }}
            />
            <div className="w-1 h-3 rounded-full bg-[#b8934f]/30 mt-1" />
          </div>
        ) : (
          /* Circular Scroll Progress Meter */
          <div className="relative w-9 h-9 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 36 36">
              <circle
                cx="18"
                cy="18"
                r="14"
                className="text-black/10 dark:text-white/10 stroke-current"
                strokeWidth="2.5"
                fill="none"
              />
              <circle
                cx="18"
                cy="18"
                r="14"
                className="text-[#b8934f] stroke-current transition-all duration-150"
                strokeWidth="2.5"
                strokeDasharray="88"
                strokeDashoffset={88 - scrollProgress * 88}
                strokeLinecap="round"
                fill="none"
              />
            </svg>
            <span className="absolute text-[10px] font-mono font-medium text-[#b8934f]">
              {Math.round(scrollProgress * 100)}%
            </span>
          </div>
        )}
      </div>

      <style>{`
        @keyframes liquidDrip {
          0% {
            transform: translateY(0) scaleY(1);
            opacity: 1;
          }
          50% {
            transform: translateY(18px) scaleY(1.7) scaleX(0.7);
            opacity: 0.9;
          }
          85% {
            transform: translateY(32px) scaleY(0.8) scaleX(1.3);
            opacity: 0.3;
          }
          100% {
            transform: translateY(38px) scaleY(0.2);
            opacity: 0;
          }
        }
        .animate-liquidDrip {
          animation: liquidDrip 2.6s cubic-bezier(0.45, 0, 0.55, 1) infinite;
        }
      `}</style>
    </div>
  );
}
