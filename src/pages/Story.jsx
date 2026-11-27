import React, { useRef, useEffect } from 'react';
import { Sparkles, Heart, Compass, Shield } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CAFE_CONFIG } from '../data/cafeData';
import { IMAGES } from '../data/images';

gsap.registerPlugin(ScrollTrigger);

const STORY_BEATS = [
  {
    num: '01',
    title: 'The Origin',
    subtitle: 'High Altitude Micro-Lots',
    tag: 'ETHIOPIA & COLOMBIA',
    text: 'Sourced from volcanic soils above 1,900 meters, harvested exclusively by hand.',
    image: IMAGES.storyRoaster.src,
    alt: 'Single origin harvest cupping table',
  },
  {
    num: '02',
    title: 'The Craft',
    subtitle: 'Precision Mineral Alchemy',
    tag: '9-BAR EXTRACTION',
    text: 'Water mineralized with exact magnesium ratios to release fragrant floral aromatics.',
    image: IMAGES.signaturePourover.src,
    alt: 'Pour over dripper with amber coffee stream',
  },
  {
    num: '03',
    title: 'The Human Thread',
    subtitle: 'Honoring Generational Growers',
    tag: 'DIRECT ETHICAL TRADE',
    text: 'Every dollar invested directly elevates smallholder farming cooperatives.',
    image: IMAGES.heroEspresso.src,
    alt: 'Espresso extraction into ceramic cup',
  },
  {
    num: '04',
    title: 'The Sanctuary',
    subtitle: 'Quiet Kyoto Kissaten Soul',
    tag: 'ARCHITECTURAL HAVEN',
    text: 'A deliberate architectural pause built from travertine, warm cedar, and silence.',
    image: IMAGES.interiorDawn.src,
    alt: 'Dawn sanctuary interior',
  },
];

export default function Story() {
  const containerRef = useRef(null);
  const beatsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      beatsRef.current.forEach((el, idx) => {
        if (!el) return;
        gsap.from(el.querySelector('.beat-card'), {
          y: 60,
          opacity: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative z-10 pt-36 pb-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Intro Editorial Header */}
      <div className="max-w-3xl mb-24">
        <span className="eyebrow">The Philosophy</span>
        <h1 className="text-fluid-display font-serif font-light mt-2">
          Poured with Reverence
        </h1>
        <p className="text-base sm:text-lg text-[#24211d]/80 dark:text-[#f4ede1]/80 mt-6 leading-relaxed">
          {CAFE_CONFIG.story.lead}
        </p>
      </div>

      {/* 4-BEAT SEQUENCE */}
      <div className="space-y-32">
        {STORY_BEATS.map((beat, idx) => (
          <div
            key={beat.num}
            ref={(el) => (beatsRef.current[idx] = el)}
            className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center ${
              idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
            }`}
          >
            {/* Visual Column */}
            <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
              <div className="beat-card relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl group liquid-glass">
                <img
                  src={beat.image}
                  alt={beat.alt}
                  loading="lazy"
                  className="w-full h-full object-cover editorial-grade group-hover:scale-105 transition-transform duration-1000"
                />
                <span className="absolute top-6 left-6 px-3.5 py-1 rounded-full liquid-glass text-[10px] font-mono tracking-widest uppercase text-[#b8934f]">
                  {beat.tag}
                </span>
              </div>
            </div>

            {/* Narrative Column */}
            <div className={`lg:col-span-5 space-y-4 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
              <span className="font-mono text-sm text-[#b8934f] tracking-widest">
                BEAT {beat.num} / 04
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif">
                {beat.title}
              </h2>
              <p className="font-mono text-xs text-[#b8934f]/90 uppercase tracking-wider">
                {beat.subtitle}
              </p>
              <p className="text-sm sm:text-base text-[#24211d]/75 dark:text-[#f4ede1]/75 leading-relaxed pt-2">
                {beat.text}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* EDITORIAL PULL-QUOTE */}
      <div className="my-36 py-20 px-6 sm:px-16 rounded-3xl liquid-glass text-center max-w-4xl mx-auto space-y-6">
        <span className="eyebrow">Founder Reflection</span>
        <blockquote className="font-serif text-2xl sm:text-4xl font-light italic leading-snug text-[#24211d] dark:text-[#f4ede1]">
          {CAFE_CONFIG.story.founderNote}
        </blockquote>
        <p className="font-mono text-xs uppercase tracking-widest text-[#b8934f]">
          {CAFE_CONFIG.story.founderAuthor}
        </p>
      </div>

      {/* CRAFT CERAMICS & ROASTER STRIP */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-8">
        <div className="rounded-3xl overflow-hidden aspect-[16/10] liquid-glass">
          <img
            src={IMAGES.ceramicShelves.src}
            alt={IMAGES.ceramicShelves.alt}
            loading="lazy"
            className="w-full h-full object-cover editorial-grade"
          />
        </div>
        <div className="space-y-4 md:pl-8">
          <span className="eyebrow">Handmade Vessels</span>
          <h3 className="font-serif text-2xl sm:text-3xl">Shigaraki Clay & Raw Glazes</h3>
          <p className="text-sm text-[#24211d]/80 dark:text-[#f4ede1]/80 leading-relaxed">
            Every cup in our cafe is thrown on manual kick-wheels by fifth-generation artisans in Shiga Prefecture. The raw volcanic iron in the clay retains brewing warmth while feeling gently textured in the palm.
          </p>
        </div>
      </div>
    </div>
  );
}
