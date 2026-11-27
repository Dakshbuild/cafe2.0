import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Sun, Sunset, Moon, Sparkles, Clock } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IMAGES } from '../data/images';
import { CAFE_CONFIG } from '../data/cafeData';
import { toggleAmbientSound, getAudioState } from '../utils/audio';

gsap.registerPlugin(ScrollTrigger);

const TIME_PHASES = [
  {
    key: 'dawn',
    time: '07:00',
    title: 'Dawn Stillness',
    description: 'Crisp morning air, fresh grinding burrs, sunbeams cutting through industrial steel mullions.',
    image: IMAGES.interiorDawn.src,
    bg: '#f4ede1',
    accent: '#b8934f',
  },
  {
    key: 'midday',
    time: '12:30',
    title: 'Diffused Daylight',
    description: 'Skylight illumination, soft chatter, balanced natural light for thoughtful reading.',
    image: IMAGES.interiorMidday.src,
    bg: '#ede6da',
    accent: '#a88242',
  },
  {
    key: 'golden',
    time: '17:15',
    title: 'Golden Slant',
    description: 'Long slanting shadows, amber reflections on fluted travertine, afternoon pour-overs.',
    image: IMAGES.interiorGolden.src,
    bg: '#2d251f',
    accent: '#e2a95c',
  },
  {
    key: 'night',
    time: '20:00',
    title: 'Candlelit Kissaten',
    description: 'Intimate glowing pendant lamps, dark timber warmth, vinyl records and cold-drip flights.',
    image: IMAGES.interiorNight.src,
    bg: '#141210',
    accent: '#d9a05b',
  },
];

export default function Ambience() {
  const [sliderVal, setSliderVal] = useState(0); // 0 to 3
  const [audioPlaying, setAudioPlaying] = useState(false);
  const containerRef = useRef(null);
  const horizontalSectionRef = useRef(null);
  const horizontalTrackRef = useRef(null);

  // Sync horizontal scroll band
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (horizontalTrackRef.current && horizontalSectionRef.current) {
        const totalScroll = horizontalTrackRef.current.scrollWidth - window.innerWidth;
        if (totalScroll > 0) {
          gsap.to(horizontalTrackRef.current, {
            x: -totalScroll,
            ease: 'none',
            scrollTrigger: {
              trigger: horizontalSectionRef.current,
              pin: true,
              scrub: 1.2,
              start: 'top top',
              end: () => `+=${totalScroll}`,
            },
          });
        }
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const activePhase = TIME_PHASES[Math.round(sliderVal)];

  const handleAudio = () => {
    const s = toggleAmbientSound();
    setAudioPlaying(s);
  };

  return (
    <div ref={containerRef} className="relative z-10 pt-36 pb-32">
      {/* Intro Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <span className="eyebrow">The Architecture of Stillness</span>
        <h1 className="text-fluid-display font-serif font-light mt-2">
          Sound, Scent & Light
        </h1>
        <p className="text-sm sm:text-base text-[#24211d]/75 dark:text-[#f4ede1]/75 mt-6 max-w-xl leading-relaxed">
          We designed our sanctuary not simply as a place to buy coffee, but as a sensory instrument. The light shifts by the minute, the acoustic reflections are softened by felt and wood, and time moves at half-speed.
        </p>
      </div>

      {/* DAY TO NIGHT INTERACTIVE CROSS-FADE SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-32">
        <div className="relative rounded-3xl overflow-hidden min-h-[480px] sm:min-h-0 aspect-[4/5] sm:aspect-[16/10] md:aspect-[16/9] shadow-2xl bg-black">
          {/* Stacked Images for pure opacity crossfade */}
          {TIME_PHASES.map((phase, idx) => {
            const opacity = Math.max(0, 1 - Math.abs(sliderVal - idx));
            return (
              <img
                key={phase.key}
                src={phase.image}
                alt={phase.title}
                loading={idx === 0 ? 'eager' : 'lazy'}
                className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-out editorial-grade"
                style={{ opacity }}
              />
            );
          })}

          {/* Scrim Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

          {/* Information & Time Scrubber Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="text-white max-w-md">
              <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-[#b8934f] uppercase mb-2">
                <Clock className="w-3.5 h-3.5" />
                <span>{activePhase.time} · {activePhase.key.toUpperCase()}</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl">{activePhase.title}</h2>
              <p className="text-xs sm:text-sm text-white/80 mt-2 leading-relaxed font-light">
                {activePhase.description}
              </p>
            </div>

            {/* Glass Time Scrubber Slider */}
            <div className="liquid-glass rounded-2xl p-4 sm:p-5 flex flex-col gap-3 min-w-[280px] sm:min-w-[340px]">
              <div className="flex items-center justify-between text-xs font-mono text-white/80">
                <span>07:00 Dawn</span>
                <span className="text-[#b8934f] font-semibold">{activePhase.time}</span>
                <span>20:00 Night</span>
              </div>
              <input
                type="range"
                min="0"
                max="3"
                step="0.02"
                value={sliderVal}
                onChange={(e) => setSliderVal(parseFloat(e.target.value))}
                aria-label="Time of day ambience scrubber"
                className="w-full accent-[#b8934f] cursor-pointer h-1.5 bg-white/20 rounded-lg appearance-none"
              />
              <div className="flex justify-between text-[10px] font-mono uppercase tracking-wider text-white/60">
                <span>Dawn</span>
                <span>Midday</span>
                <span>Golden</span>
                <span>Dusk</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HORIZONTAL SCROLL BAND OF INTERIOR PERSPECTIVES */}
      <section
        ref={horizontalSectionRef}
        className="relative h-screen flex flex-col justify-center overflow-hidden bg-black/5 dark:bg-white/5 py-12"
      >
        <div className="px-6 sm:px-12 mb-8">
          <span className="eyebrow">Spatial Perspectives</span>
          <h2 className="text-2xl sm:text-4xl font-serif mt-1">
            Travertine, Cedar & Glass
          </h2>
        </div>

        <div
          ref={horizontalTrackRef}
          className="flex gap-8 px-6 sm:px-12 select-none w-max items-center"
        >
          <div className="w-[340px] sm:w-[460px] aspect-[4/3] rounded-3xl overflow-hidden liquid-glass flex-shrink-0 group">
            <img
              src={IMAGES.interiorDawn.src}
              alt="Dawn light"
              className="w-full h-full object-cover editorial-grade group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="w-[340px] sm:w-[460px] aspect-[4/3] rounded-3xl overflow-hidden liquid-glass flex-shrink-0 group">
            <img
              src={IMAGES.ceramicShelves.src}
              alt="Handmade pottery collection"
              className="w-full h-full object-cover editorial-grade group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="w-[340px] sm:w-[460px] aspect-[4/3] rounded-3xl overflow-hidden liquid-glass flex-shrink-0 group">
            <img
              src={IMAGES.interiorGolden.src}
              alt="Golden hour terrace"
              className="w-full h-full object-cover editorial-grade group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="w-[340px] sm:w-[460px] aspect-[4/3] rounded-3xl overflow-hidden liquid-glass flex-shrink-0 group">
            <img
              src={IMAGES.rainWindow.src}
              alt="Rainy window reading"
              className="w-full h-full object-cover editorial-grade group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="w-[340px] sm:w-[460px] aspect-[4/3] rounded-3xl overflow-hidden liquid-glass flex-shrink-0 group">
            <img
              src={IMAGES.interiorNight.src}
              alt="Night kissaten bar"
              className="w-full h-full object-cover editorial-grade group-hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>
      </section>

      {/* STICKY SPLIT: SOUND, SCENT, LIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-6">
            <span className="eyebrow">Sensory Calibration</span>
            <h2 className="text-fluid-section font-serif">
              An Orchestration of Senses
            </h2>
            <p className="text-sm text-[#24211d]/75 dark:text-[#f4ede1]/75 leading-relaxed">
              We tune the acoustic frequencies in the room to 432Hz harmonics. The aroma of freshly ground Gesha fills the entrance corridor, balanced by cedar incense imported from Awaji Island.
            </p>

            {/* Ambient Audio Player Toggle */}
            <div className="liquid-glass rounded-2xl p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleAudio}
                  aria-label="Toggle ambient room tone"
                  className="w-11 h-11 rounded-full bg-[#b8934f] text-[#13110f] flex items-center justify-center hover:scale-105 transition-transform shadow-lg"
                >
                  {audioPlaying ? <Volume2 className="w-5 h-5 animate-pulse" /> : <VolumeX className="w-5 h-5" />}
                </button>
                <div>
                  <p className="text-xs font-mono font-semibold tracking-wide">
                    {CAFE_CONFIG.audioTrack.title}
                  </p>
                  <p className="text-[11px] text-[#24211d]/60 dark:text-[#f4ede1]/60">
                    {audioPlaying ? 'Live Synthesized Tone Active' : 'Click to preview ambient tape'}
                  </p>
                </div>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="liquid-glass p-8 rounded-3xl space-y-3">
              <span className="font-mono text-xs text-[#b8934f]">01 / ACOUSTICS</span>
              <h3 className="font-serif text-2xl">Fluted Acoustic Diffusion</h3>
              <p className="text-sm text-[#24211d]/80 dark:text-[#f4ede1]/80 leading-relaxed">
                Slatted cedar paneling absorbing harsh echoes, allowing private low-register conversations to remain completely intimate even during busy morning rushes.
              </p>
            </div>

            <div className="liquid-glass p-8 rounded-3xl space-y-3">
              <span className="font-mono text-xs text-[#b8934f]">02 / OLFACTORY</span>
              <h3 className="font-serif text-2xl">Awaji Cedar & Bergamot</h3>
              <p className="text-sm text-[#24211d]/80 dark:text-[#f4ede1]/80 leading-relaxed">
                A subtle, non-intrusive botanical scent profile custom-distilled to sharpen sensory palate sensitivity before your first sip of single-origin filter.
              </p>
            </div>

            <div className="liquid-glass p-8 rounded-3xl space-y-3">
              <span className="font-mono text-xs text-[#b8934f]">03 / ILLUMINATION</span>
              <h3 className="font-serif text-2xl">Warm Dimming Kelvin Gradients</h3>
              <p className="text-sm text-[#24211d]/80 dark:text-[#f4ede1]/80 leading-relaxed">
                Our custom blown-glass pendants drift from 4000K crisp white at sunrise down to 2100K candlelight warmth as night falls, matching the human circadian curve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SEATING & CAPACITY GUIDE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="eyebrow">Zones of Intention</span>
          <h2 className="text-3xl sm:text-4xl font-serif mt-2">
            Seating & Architectural Spaces
          </h2>
          <p className="text-xs sm:text-sm text-[#24211d]/70 dark:text-[#f4ede1]/70 mt-2 font-mono">
            {CAFE_CONFIG.interior.materials}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="liquid-glass rounded-3xl p-6 hover-lift flex flex-col justify-between">
            <div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-5">
                <img
                  src={IMAGES.interiorDawn.src}
                  alt="Window Bar"
                  className="w-full h-full object-cover editorial-grade"
                />
              </div>
              <span className="font-mono text-xs text-[#b8934f]">ZONE 01</span>
              <h3 className="font-serif text-xl mt-1">The Travertine Window Bar</h3>
              <p className="text-xs sm:text-sm text-[#24211d]/75 dark:text-[#f4ede1]/75 mt-2 leading-relaxed">
                Overlooking the stone courtyard. Fitted with hidden concealed power ports for quiet morning reading and intentional solo work.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-black/10 dark:border-white/10 flex justify-between text-xs font-mono">
              <span>Capacity: 8 Solo Stools</span>
              <span className="text-[#b8934f]">Walk-ins Welcome</span>
            </div>
          </div>

          <div className="liquid-glass rounded-3xl p-6 hover-lift flex flex-col justify-between">
            <div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-5">
                <img
                  src={IMAGES.interiorMidday.src}
                  alt="Sunken Lounge"
                  className="w-full h-full object-cover editorial-grade"
                />
              </div>
              <span className="font-mono text-xs text-[#b8934f]">ZONE 02</span>
              <h3 className="font-serif text-xl mt-1">The Sunken Communal Pavilion</h3>
              <p className="text-xs sm:text-sm text-[#24211d]/75 dark:text-[#f4ede1]/75 mt-2 leading-relaxed">
                Centred around an ancient potted olive tree under the glass atrium skylight. Low-slung Danish oak chairs for unhurried conversations.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-black/10 dark:border-white/10 flex justify-between text-xs font-mono">
              <span>Capacity: 16 Seats</span>
              <span className="text-[#b8934f]">Reservable</span>
            </div>
          </div>

          <div className="liquid-glass rounded-3xl p-6 hover-lift flex flex-col justify-between">
            <div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-5">
                <img
                  src={IMAGES.interiorNight.src}
                  alt="Omakase Bar"
                  className="w-full h-full object-cover editorial-grade"
                />
              </div>
              <span className="font-mono text-xs text-[#b8934f]">ZONE 03</span>
              <h3 className="font-serif text-xl mt-1">Espresso Omakase Counter</h3>
              <p className="text-xs sm:text-sm text-[#24211d]/75 dark:text-[#f4ede1]/75 mt-2 leading-relaxed">
                Sit face-to-face with our head baristas. Experience multi-course cuppings and micro-lot extractions poured by hand.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-black/10 dark:border-white/10 flex justify-between text-xs font-mono">
              <span>Capacity: 6 Counters</span>
              <span className="text-[#b8934f]">Reservation Only</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
