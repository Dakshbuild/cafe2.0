import React, { useEffect, useRef, useState } from 'react';

export default function AtmosphereBackground({ reduceMotion = false }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const [isTabActive, setIsTabActive] = useState(true);

  // Mouse move listener for ultra-subtle parallax
  useEffect(() => {
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      // Normalized between -1 and 1
      mouseRef.current.targetX = (e.clientX / innerWidth - 0.5) * 2;
      mouseRef.current.targetY = (e.clientY / innerHeight - 0.5) * 2;
    };

    const handleVisibility = () => {
      setIsTabActive(!document.hidden);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  // Canvas-based organic steam wisps and subtle ambient particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Warm ambient coffee dust motes & gentle steam micro-particles
    const particleCount = window.innerWidth < 768 ? 20 : 36;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.8 + 0.6,
      opacity: Math.random() * 0.35 + 0.1,
      speedY: -(Math.random() * 0.35 + 0.15), // drifting slowly upward like steam
      speedX: (Math.random() - 0.5) * 0.2,
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: Math.random() * 0.02 + 0.01,
      goldTint: Math.random() > 0.4,
    }));

    // Soft procedural steam ribbons
    const steamBands = [
      { x: width * 0.32, y: height * 0.75, width: 140, alpha: 0.045, phase: 0, speed: 0.008 },
      { x: width * 0.55, y: height * 0.65, width: 180, alpha: 0.04, phase: 2.1, speed: 0.006 },
      { x: width * 0.72, y: height * 0.8, width: 130, alpha: 0.035, phase: 4.2, speed: 0.007 },
    ];

    let lastTime = performance.now();

    const render = (time) => {
      const dt = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;

      // Smooth mouse lerp
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.04;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.04;

      if (containerRef.current) {
        containerRef.current.style.setProperty('--mouse-x', mouseRef.current.x.toFixed(4));
        containerRef.current.style.setProperty('--mouse-y', mouseRef.current.y.toFixed(4));
      }

      ctx.clearRect(0, 0, width, height);

      if (!reduceMotion && isTabActive) {
        // Draw soft ambient steam ribbons
        steamBands.forEach((band) => {
          band.phase += band.speed;
          const currentX = band.x + Math.sin(band.phase) * 35 + mouseRef.current.x * 20;

          const grad = ctx.createRadialGradient(
            currentX,
            band.y - Math.sin(band.phase * 0.8) * 40,
            10,
            currentX,
            band.y,
            band.width * 1.5
          );
          grad.addColorStop(0, `rgba(217, 160, 91, ${band.alpha * 1.4})`);
          grad.addColorStop(0.5, `rgba(184, 147, 79, ${band.alpha * 0.6})`);
          grad.addColorStop(1, 'rgba(26, 21, 18, 0)');

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.ellipse(
            currentX,
            band.y - Math.sin(band.phase * 0.7) * 30,
            band.width,
            band.width * 1.8,
            Math.sin(band.phase * 0.5) * 0.2,
            0,
            Math.PI * 2
          );
          ctx.fill();
        });

        // Draw delicate floating warm particles
        particles.forEach((p) => {
          p.y += p.speedY;
          p.x += p.speedX + mouseRef.current.x * 0.15;
          p.pulse += p.pulseSpeed;

          // Wrap around top
          if (p.y < -20) {
            p.y = height + 20;
            p.x = Math.random() * width;
          }
          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;

          const currentOpacity = p.opacity * (0.7 + Math.sin(p.pulse) * 0.3);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

          if (p.goldTint) {
            ctx.fillStyle = `rgba(217, 160, 91, ${currentOpacity})`;
            ctx.shadowColor = 'rgba(184, 147, 79, 0.4)';
            ctx.shadowBlur = 6;
          } else {
            ctx.fillStyle = `rgba(244, 237, 225, ${currentOpacity * 0.8})`;
            ctx.shadowColor = 'rgba(244, 237, 225, 0.2)';
            ctx.shadowBlur = 4;
          }

          ctx.fill();
          ctx.shadowBlur = 0; // reset
        });
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [reduceMotion, isTabActive]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-[#13110f]"
    >
      {/* 1. Base Rich Espresso & Charcoal Gradient Foundation */}
      <div
        className="absolute inset-0 transition-transform duration-1000 ease-out"
        style={{
          background: `
            radial-gradient(ellipse 90% 80% at 50% -10%, #2a2018 0%, #171310 50%, #0d0b09 100%)
          `,
        }}
      />

      {/* 2. Primary Warm Golden Light Core (Soft volumetric illumination behind Hero) */}
      <div
        className="absolute w-[80vw] sm:w-[65vw] h-[70vh] sm:h-[65vh] rounded-full blur-3xl opacity-60 mix-blend-screen transition-transform duration-700 ease-out will-change-transform"
        style={{
          top: '8%',
          left: '18%',
          background: `
            radial-gradient(circle at 45% 45%, rgba(217, 160, 91, 0.28) 0%, rgba(184, 147, 79, 0.16) 45%, rgba(85, 48, 24, 0.05) 75%, transparent 100%)
          `,
          transform: 'translate3d(calc(var(--mouse-x, 0) * 22px), calc(var(--mouse-y, 0) * 18px), 0)',
          animation: reduceMotion ? 'none' : 'ambient-glow-pulse 18s ease-in-out infinite alternate',
        }}
      />

      {/* 3. Secondary Warm Amber / Caramel Horizon Pool (Right side warmth) */}
      <div
        className="absolute w-[60vw] h-[60vw] rounded-full blur-3xl opacity-40 mix-blend-screen transition-transform duration-1000 ease-out will-change-transform"
        style={{
          top: '35%',
          right: '-10%',
          background: `
            radial-gradient(circle, rgba(184, 147, 79, 0.22) 0%, rgba(120, 68, 30, 0.12) 50%, transparent 80%)
          `,
          transform: 'translate3d(calc(var(--mouse-x, 0) * -18px), calc(var(--mouse-y, 0) * -14px), 0)',
          animation: reduceMotion ? 'none' : 'ambient-glow-drift 24s ease-in-out infinite alternate',
        }}
      />

      {/* 4. Deep Charcoal / Dark Roasted Base Glow (Bottom center foundation) */}
      <div
        className="absolute w-[70vw] h-[45vh] rounded-full blur-3xl opacity-35 mix-blend-screen transition-transform duration-1000 ease-out will-change-transform"
        style={{
          bottom: '-5%',
          left: '15%',
          background: `
            radial-gradient(circle, rgba(196, 142, 75, 0.15) 0%, rgba(61, 35, 20, 0.08) 60%, transparent 80%)
          `,
          transform: 'translate3d(calc(var(--mouse-x, 0) * 12px), calc(var(--mouse-y, 0) * 10px), 0)',
        }}
      />

      {/* 5. Delicate HTML5 Canvas Particle & Steam Ribbon Overlay */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none opacity-85"
      />

      {/* 6. Cinematic Vignette (Deepens perimeter, centers focus, guarantees perfect text readability) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 95% 85% at 50% 40%, transparent 35%, rgba(13, 11, 9, 0.55) 75%, rgba(8, 7, 5, 0.92) 100%)
          `,
        }}
      />

      {/* CSS Keyframes for subtle organic breathing */}
      <style>{`
        @keyframes ambient-glow-pulse {
          0% {
            transform: translate(0, 0) scale(1);
            opacity: 0.60;
          }
          50% {
            transform: translate(2vw, 3vh) scale(1.06);
            opacity: 0.72;
          }
          100% {
            transform: translate(-1.5vw, -2vh) scale(0.96);
            opacity: 0.62;
          }
        }
        @keyframes ambient-glow-drift {
          0% {
            transform: translate(0, 0) scale(1);
            opacity: 0.40;
          }
          50% {
            transform: translate(-3vw, 2vh) scale(1.08);
            opacity: 0.52;
          }
          100% {
            transform: translate(2vw, -3vh) scale(0.95);
            opacity: 0.42;
          }
        }
      `}</style>
    </div>
  );
}
