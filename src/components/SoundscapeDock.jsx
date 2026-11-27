import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Disc3, Sparkles, X, ChevronUp, ChevronDown } from 'lucide-react';
import { toggleAmbientSound, getAudioState } from '../utils/audio';

export default function SoundscapeDock() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [currentTone, setCurrentTone] = useState('Kyoto Kissaten Tape');

  useEffect(() => {
    setIsPlaying(getAudioState());
  }, []);

  const handleToggle = () => {
    const next = toggleAmbientSound();
    setIsPlaying(next);
  };

  const tones = [
    { name: 'Kyoto Kissaten Tape', desc: 'Warm 55Hz sub drone + analog vinyl flutter' },
    { name: 'Dawn Mist at Toranomon', desc: 'Gentle low-pass ceramic room resonance' },
    { name: 'Rainfall on Cedar Eaves', desc: 'Soft pink noise texture with natural roll-off' },
  ];

  return (
    <aside
      aria-label="Sanctuary Ambient Audio Player"
      className="fixed bottom-20 sm:bottom-8 left-4 sm:left-8 z-40 transition-all duration-500"
    >
      <div className="liquid-glass rounded-2xl border-white/20 shadow-2xl p-2.5 sm:p-3 text-[#24211d] dark:text-[#f4ede1] flex flex-col gap-2 max-w-[280px] sm:max-w-xs">
        {/* Main Bar */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleToggle}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
              isPlaying
                ? 'bg-[#b8934f] text-[#13110f] shadow-lg shadow-[#b8934f]/30'
                : 'bg-black/10 dark:bg-white/10 text-[#b8934f] hover:bg-[#b8934f]/20'
            }`}
            title={isPlaying ? 'Pause soundscape' : 'Play ambient soundscape'}
          >
            {isPlaying ? (
              <Disc3 className="w-5 h-5 animate-spin text-[#13110f]" style={{ animationDuration: '4s' }} />
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
          </button>

          <div
            className="flex-1 min-w-0 cursor-pointer select-none"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-mono tracking-wider uppercase text-[#b8934f] font-semibold truncate">
                Soundscape
              </span>
              {isPlaying && (
                <span className="flex items-end gap-0.5 h-3">
                  <span className="w-0.5 bg-[#b8934f] rounded-full animate-pulse h-2" />
                  <span className="w-0.5 bg-[#b8934f] rounded-full animate-pulse h-3" style={{ animationDelay: '150ms' }} />
                  <span className="w-0.5 bg-[#b8934f] rounded-full animate-pulse h-1.5" style={{ animationDelay: '300ms' }} />
                </span>
              )}
            </div>
            <p className="text-xs font-serif truncate text-[#24211d]/90 dark:text-[#f4ede1]/90">
              {isPlaying ? currentTone : 'Silence Sanctuary'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-6 h-6 flex items-center justify-center text-white/50 hover:text-white"
          >
            {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Expanded Options */}
        {isExpanded && (
          <div className="pt-2 border-t border-black/10 dark:border-white/10 space-y-1.5 animate-fadeIn">
            <span className="text-[9px] font-mono uppercase tracking-widest text-[#24211d]/60 dark:text-[#f4ede1]/60 block px-1">
              Select Acoustic Room:
            </span>
            {tones.map((t) => (
              <button
                key={t.name}
                type="button"
                onClick={() => {
                  setCurrentTone(t.name);
                  if (!isPlaying) handleToggle();
                }}
                className={`w-full text-left p-2 rounded-xl transition-all text-xs ${
                  currentTone === t.name && isPlaying
                    ? 'bg-[#b8934f]/20 border border-[#b8934f]/40 text-[#b8934f]'
                    : 'hover:bg-black/5 dark:hover:bg-white/5 text-[#24211d]/80 dark:text-[#f4ede1]/80'
                }`}
              >
                <div className="font-serif text-xs font-medium">{t.name}</div>
                <div className="text-[10px] font-mono opacity-70 truncate">{t.desc}</div>
              </button>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
