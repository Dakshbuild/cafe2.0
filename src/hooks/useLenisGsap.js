import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useLenisGsap(reduceMotion = false) {
  useEffect(() => {
    if (reduceMotion) {
      ScrollTrigger.getAll().forEach(t => t.kill());
      return;
    }

    // Initialize Lenis with snappy, luxurious response
    const lenis = new Lenis({
      duration: 0.85,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.15,
      touchMultiplier: 1.8,
    });

    // Connect Lenis scroll to GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // Sync Lenis to GSAP Ticker
    const tickerUpdate = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerUpdate);
    gsap.ticker.lagSmoothing(0);

    // Refresh triggers on load
    ScrollTrigger.refresh();

    return () => {
      gsap.ticker.remove(tickerUpdate);
      lenis.destroy();
    };
  }, [reduceMotion]);
}
