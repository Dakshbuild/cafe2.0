import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 relative z-10 pt-20">
      <div className="space-y-6 max-w-md mx-auto">
        {/* Steaming Ceramic Cup SVG */}
        <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
          <svg className="w-24 h-24" viewBox="0 0 64 64" fill="none">
            {/* Steam curves */}
            <path
              d="M26 14 Q28 8 26 3"
              stroke="#b8934f"
              strokeWidth="2"
              strokeLinecap="round"
              className="animate-pulse"
            />
            <path
              d="M34 16 Q37 9 34 2"
              stroke="#b8934f"
              strokeWidth="2"
              strokeLinecap="round"
              className="animate-pulse delay-150"
            />
            <path
              d="M42 14 Q44 8 42 3"
              stroke="#b8934f"
              strokeWidth="2"
              strokeLinecap="round"
              className="animate-pulse delay-300"
            />

            {/* Empty cup body */}
            <path
              d="M16 24 C16 48, 48 48, 48 24 Z"
              stroke="#b8934f"
              strokeWidth="2.5"
              fill="rgba(184, 147, 79, 0.08)"
            />
            <ellipse cx="32" cy="24" rx="16" ry="4" stroke="#b8934f" strokeWidth="2" fill="none" />
            <path
              d="M48 28 C56 28, 57 38, 46 41"
              stroke="#b8934f"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
            <line x1="12" y1="52" x2="52" y2="52" stroke="#b8934f" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </div>

        <span className="eyebrow">Error 404</span>
        <h1 className="text-3xl sm:text-5xl font-serif">
          This cup is empty.
        </h1>
        <p className="text-sm text-[#24211d]/75 dark:text-[#f4ede1]/75 leading-relaxed">
          The extraction you were looking for has vanished into thin air. Return to the sanctuary counter for a fresh pour.
        </p>

        <div className="pt-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#b8934f] text-[#13110f] rounded-full text-xs uppercase font-semibold tracking-widest hover:bg-[#d9a05b] transition-colors shadow-lg"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to Sanctuary
          </Link>
        </div>
      </div>
    </div>
  );
}
