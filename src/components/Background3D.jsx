import React, { useRef, useMemo, useEffect, useState, Component } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Instances, Instance, Sparkles, Environment, PerspectiveCamera } from '@react-three/drei';
import { EffectComposer, DepthOfField, Bloom, Vignette, Noise } from '@react-three/postprocessing';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * ------------------------------------------------------------------
 * CINEMATIC 3D BACKGROUND CONFIGURATION — TWEAKABLE VALUES
 * ------------------------------------------------------------------
 */
// Tweakable settings object for Background3D
const BACKGROUND_3D_CONFIG = {
  // 1. BEAN COUNTS & DEPTH SPREAD
  beanCountDesktop: 52,        // 40-60 coffee beans on desktop
  beanCountMobile: 18,         // ~20 beans on mobile for lightweight 60fps
  
  // 2. COLOURS & AMBIENCE
  backdropTop: '#0b0705',      // Near-black warm coffee dark backdrop top
  backdropBottom: '#1a0f0a',   // Near-black warm coffee dark backdrop bottom
  accentGlow: '#b8934f',       // Cafe signature warm gold accent (#b8934f)
  beanColor: '#2b160d',        // Deep roasted glossy coffee bean tone
  sparklesColor: '#d9a05b',    // Floating dust / steam particles warm gold
  keyLightColor: '#ffb86b',    // Strong warm key light from top-right
  rimLightColor: '#6ba4ff',    // Cool rim light from behind-left for edge glow

  // 3. MATERIAL PROPERTIES
  beanRoughness: 0.35,         // Roughness ~0.35 for smooth surface sheen
  beanClearcoat: 1.0,          // Clearcoat 1 for rich glossy reflection
  beanClearcoatRoughness: 0.2, // Clearcoat roughness 0.2

  // 4. POST-PROCESSING & BLUR STRENGTH
  dofFocusDistance: 0.025,     // Focus distance for Depth of Field
  dofFocalLength: 0.07,        // Focal length
  dofBokehScale: 3.2,          // Bokeh blur strength for foreground & background
  bloomIntensity: 0.36,        // Subtle highlight bloom
  vignetteDarkness: 0.72,      // Vignette darkness for mood and focus
  noiseOpacity: 0.022,         // Fine film grain texture

  // 5. MOTION & SCROLL SPEEDS
  scrollDriftZ: 2.8,           // How far camera / scene pushes forward on scroll
  scrollRotateFactor: 0.65,    // How much beans rotate as you scroll down
  mouseParallaxSpeed: 0.38,    // Damped mouse tracking sensitivity
  floatSpeed: 0.85,            // Natural floating oscillation speed
};

// Check WebGL availability safely
function isWebGLAvailable() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

// Procedural Coffee Bean Geometry with longitudinal center crease
function createCoffeeBeanGeometry() {
  const geom = new THREE.SphereGeometry(0.72, 32, 24);
  const pos = geom.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Oblong bean proportions
    x *= 0.72;
    y *= 1.18;
    z *= 0.58;

    // Organic longitudinal crease on front face (z > 0)
    if (z > 0) {
      const distFromCenter = Math.abs(x);
      if (distFromCenter < 0.28) {
        const indentFactor = 1 - distFromCenter / 0.28;
        const verticalTaper = Math.cos((y / 0.85) * Math.PI * 0.5);
        if (verticalTaper > 0) {
          z -= indentFactor * 0.22 * verticalTaper;
        }
      }
    }

    pos.setXYZ(i, x, y, z);
  }

  geom.computeVertexNormals();
  return geom;
}

// Deterministic bean data generation for consistent, pure rendering
function generateBeanPlacements(count) {
  const beans = [];
  const fgCount = Math.max(3, Math.round(count * 0.12)); // Foreground (~12%)
  const bgCount = Math.max(4, Math.round(count * 0.25)); // Background (~25%)
  const midCount = count - fgCount - bgCount;           // Middleground (~63%)

  let seed = 73;
  const rnd = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  // 1. Foreground beans: larger, close to camera, framed around screen edges
  for (let i = 0; i < fgCount; i++) {
    const angle = (i / fgCount) * Math.PI * 2 + rnd() * 0.4;
    const radius = 3.8 + rnd() * 2.0;
    beans.push({
      id: `fg-${i}`,
      position: [Math.cos(angle) * radius, Math.sin(angle) * (radius * 0.65), 1.3 + rnd() * 1.5],
      rotation: [rnd() * Math.PI * 2, rnd() * Math.PI * 2, rnd() * Math.PI],
      scale: 1.35 + rnd() * 0.5,
      rotSpeed: [(rnd() - 0.5) * 0.35, (rnd() - 0.5) * 0.45, (rnd() - 0.5) * 0.25],
      floatSpeed: 0.6 + rnd() * 0.5,
      phase: rnd() * Math.PI * 2,
    });
  }

  // 2. Middleground beans: medium, crisp in focus
  for (let i = 0; i < midCount; i++) {
    beans.push({
      id: `mid-${i}`,
      position: [(rnd() - 0.5) * 13, (rnd() - 0.5) * 9, -2.2 + rnd() * 2.8],
      rotation: [rnd() * Math.PI * 2, rnd() * Math.PI * 2, rnd() * Math.PI],
      scale: 0.85 + rnd() * 0.4,
      rotSpeed: [(rnd() - 0.5) * 0.3, (rnd() - 0.5) * 0.4, (rnd() - 0.5) * 0.2],
      floatSpeed: 0.5 + rnd() * 0.5,
      phase: rnd() * Math.PI * 2,
    });
  }

  // 3. Background beans: smaller, deep perspective
  for (let i = 0; i < bgCount; i++) {
    beans.push({
      id: `bg-${i}`,
      position: [(rnd() - 0.5) * 16, (rnd() - 0.5) * 11, -7.0 + rnd() * 3.5],
      rotation: [rnd() * Math.PI * 2, rnd() * Math.PI * 2, rnd() * Math.PI],
      scale: 0.45 + rnd() * 0.3,
      rotSpeed: [(rnd() - 0.5) * 0.2, (rnd() - 0.5) * 0.25, (rnd() - 0.5) * 0.15],
      floatSpeed: 0.4 + rnd() * 0.4,
      phase: rnd() * Math.PI * 2,
    });
  }

  return beans;
}

// Individual animated bean instance
function SingleBeanInstance({ data }) {
  const ref = useRef();
  const initialY = data.position[1];

  useFrame((state, delta) => {
    if (!ref.current) return;
    // Slow individual rotation
    ref.current.rotation.x += data.rotSpeed[0] * delta;
    ref.current.rotation.y += data.rotSpeed[1] * delta;
    ref.current.rotation.z += data.rotSpeed[2] * delta;

    // Organic floating oscillation
    ref.current.position.y =
      initialY + Math.sin(state.clock.elapsedTime * data.floatSpeed + data.phase) * 0.22;
  });

  return (
    <Instance
      ref={ref}
      position={data.position}
      rotation={data.rotation}
      scale={data.scale}
    />
  );
}

// High-performance Instanced Mesh for all beans
function BeansCollection({ beans, config }) {
  const beanGeometry = useMemo(() => createCoffeeBeanGeometry(), []);
  const beanMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(config.beanColor),
        roughness: config.beanRoughness,
        clearcoat: config.beanClearcoat,
        clearcoatRoughness: config.beanClearcoatRoughness,
        metalness: 0.04,
        reflectivity: 0.65,
      }),
    [config]
  );

  return (
    <Instances
      geometry={beanGeometry}
      material={beanMaterial}
      limit={65}
      range={beans.length}
    >
      {beans.map((bean) => (
        <SingleBeanInstance key={bean.id} data={bean} />
      ))}
    </Instances>
  );
}

// 3D Scene Controller for Camera, Parallax & Scroll Scrubbing
function SceneRig({ isMobile, reduceMotion, config, onFooterFade }) {
  const sceneGroupRef = useRef();
  const cameraRef = useRef();
  const scrollProgressRef = useRef(0);
  const currentScrollRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  const beans = useMemo(
    () => generateBeanPlacements(isMobile ? config.beanCountMobile : config.beanCountDesktop),
    [isMobile, config]
  );

  // Mouse Parallax listener
  useEffect(() => {
    if (isMobile || reduceMotion) return;

    const handleMouseMove = (e) => {
      mouseRef.current.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.targetY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isMobile, reduceMotion]);

  // GSAP ScrollTrigger listener
  useEffect(() => {
    if (reduceMotion) return;

    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.2,
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress;

        // Footer = fades to dark smoothly as user reaches the end of the site
        if (onFooterFade) {
          const fadeProgress = Math.max(0, Math.min(1, (self.progress - 0.76) / 0.22));
          onFooterFade(fadeProgress);
        }
      },
    });

    return () => {
      trigger.kill();
    };
  }, [reduceMotion, onFooterFade]);

  useFrame((state, delta) => {
    // 1. Mouse parallax with smooth damping (lerp)
    if (!isMobile && !reduceMotion && sceneGroupRef.current) {
      const m = mouseRef.current;
      m.x = THREE.MathUtils.damp(m.x, m.targetX * config.mouseParallaxSpeed, 4.0, delta);
      m.y = THREE.MathUtils.damp(m.y, m.targetY * (config.mouseParallaxSpeed * 0.75), 4.0, delta);

      sceneGroupRef.current.position.x = m.x;
      sceneGroupRef.current.position.y = m.y;
      sceneGroupRef.current.rotation.y = m.x * 0.08;
      sceneGroupRef.current.rotation.x = -m.y * 0.08;
    }

    // 2. Scroll camera drift & beans rotation
    if (!reduceMotion) {
      currentScrollRef.current = THREE.MathUtils.damp(
        currentScrollRef.current,
        scrollProgressRef.current,
        3.0,
        delta
      );
      const p = currentScrollRef.current;

      // Camera drifts forward on scroll: Hero (p=0) is wide, mid sections closer
      if (cameraRef.current) {
        cameraRef.current.position.z = 7.5 - p * config.scrollDriftZ;
        cameraRef.current.position.y = p * 0.5;
      }

      // Beans spread and rotate with scroll
      if (sceneGroupRef.current) {
        sceneGroupRef.current.rotation.z = p * 0.18;
      }
    }
  });

  return (
    <>
      <PerspectiveCamera
        ref={cameraRef}
        makeDefault
        position={[0, 0, 7.5]}
        fov={45}
        near={0.1}
        far={35}
      />
      <group ref={sceneGroupRef}>
        <BeansCollection beans={beans} config={config} />
      </group>
    </>
  );
}

// React Error Boundary for resilient WebGL fallback
class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(err) {
    console.warn('Background3D error boundary caught:', err);
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/**
 * Main Background3D Component
 */
export default function Background3D({ reduceMotion = false }) {
  const config = BACKGROUND_3D_CONFIG;
  const [isMobile, setIsMobile] = useState(() => (typeof window !== 'undefined' ? window.innerWidth < 768 : false));
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [hasWebGL] = useState(() => isWebGLAvailable());
  const footerFadeRef = useRef(null);

  // Responsive mobile detection & tab visibility guard
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    const handleVisibility = () => {
      setIsTabVisible(!document.hidden);
    };

    window.addEventListener('resize', checkMobile);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.removeEventListener('resize', checkMobile);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const handleFooterFade = (opacity) => {
    if (footerFadeRef.current) {
      footerFadeRef.current.style.opacity = opacity.toFixed(3);
    }
  };

  // Static CSS dark gradient fallback (for WebGL unavailable)
  const staticFallback = (
    <div
      className="absolute inset-0"
      style={{
        background: `radial-gradient(ellipse 95% 85% at 50% 30%, ${config.backdropTop} 0%, #120a07 60%, ${config.backdropBottom} 100%)`,
      }}
    />
  );

  return (
    <div
      aria-hidden="true"
      tabIndex={-1}
      className="fixed inset-0 pointer-events-none overflow-hidden select-none"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        pointerEvents: 'none',
      }}
    >
      {/* 1. Deep, Rich Near-Black Studio Gradient with Soft Radial Vignette & Gold Glow */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 75% 20%, rgba(184, 147, 79, 0.14) 0%, transparent 55%),
            radial-gradient(ellipse 90% 75% at 50% 35%, #180e09 0%, ${config.backdropTop} 65%, ${config.backdropBottom} 100%)
          `,
        }}
      />

      {/* 2. Interactive 3D WebGL Layer */}
      {hasWebGL ? (
        <WebGLErrorBoundary fallback={staticFallback}>
          <div className="absolute inset-0 w-full h-full">
            <Canvas
              dpr={[1, 1.5]}
              gl={{
                antialias: true,
                powerPreference: 'high-performance',
                alpha: true,
              }}
              frameloop={isTabVisible ? 'always' : 'never'}
              style={{ pointerEvents: 'none', width: '100%', height: '100%' }}
            >
              {/* Studio Lighting */}
              <ambientLight intensity={0.4} color="#3a2418" />
              
              {/* Strong warm key light from top-right */}
              <directionalLight
                position={[6.5, 8.0, 5.0]}
                intensity={2.8}
                color={config.keyLightColor}
              />

              {/* Cool rim light from behind-left for edge glow */}
              <directionalLight
                position={[-7.0, -2.5, -6.0]}
                intensity={1.8}
                color={config.rimLightColor}
              />

              {/* Soft warm fill light */}
              <pointLight
                position={[2.0, -3.0, 3.0]}
                intensity={0.8}
                color={config.keyLightColor}
              />

              {/* Studio environment for realistic physical material reflections */}
              <React.Suspense fallback={null}>
                <Environment preset="studio" environmentIntensity={0.32} />
              </React.Suspense>

              {/* Tiny floating dust/steam particles in warm gold */}
              <Sparkles
                count={isMobile ? 24 : 65}
                scale={[16, 14, 12]}
                size={isMobile ? 2.0 : 3.2}
                speed={0.4}
                opacity={0.55}
                color={config.sparklesColor}
              />

              {/* Animated Scene Rig (Camera, Parallax, Instances & GSAP ScrollTrigger) */}
              <SceneRig
                isMobile={isMobile}
                reduceMotion={reduceMotion}
                config={config}
                onFooterFade={handleFooterFade}
              />

              {/* Post-Processing Pipeline */}
              <EffectComposer disableNormalPass multisampling={0}>
                {!isMobile && (
                  <DepthOfField
                    focusDistance={config.dofFocusDistance}
                    focalLength={config.dofFocalLength}
                    bokehScale={config.dofBokehScale}
                  />
                )}
                <Bloom
                  luminanceThreshold={0.7}
                  luminanceSmoothing={0.35}
                  intensity={config.bloomIntensity}
                />
                <Vignette
                  offset={0.28}
                  darkness={config.vignetteDarkness}
                />
                <Noise
                  opacity={config.noiseOpacity}
                />
              </EffectComposer>
            </Canvas>
          </div>
        </WebGLErrorBoundary>
      ) : (
        staticFallback
      )}

      {/* 3. Readability Overlay: Subtle dark gradient between 3D layer and content */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 95% 85% at 50% 35%, rgba(11, 7, 5, 0.42) 0%, rgba(11, 7, 5, 0.72) 70%, rgba(11, 7, 5, 0.90) 100%),
            linear-gradient(180deg, rgba(11, 7, 5, 0.50) 0%, rgba(16, 10, 7, 0.28) 35%, rgba(11, 7, 5, 0.82) 100%)
          `,
        }}
      />

      {/* 4. Footer Smooth Fade to Dark Layer (driven by ScrollTrigger) */}
      <div
        ref={footerFadeRef}
        className="absolute inset-0 pointer-events-none bg-[#0b0705] transition-opacity duration-300"
        style={{ opacity: 0 }}
      />
    </div>
  );
}
