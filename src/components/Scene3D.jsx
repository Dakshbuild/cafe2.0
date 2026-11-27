import React, { useRef, useMemo, useEffect, useState, Component } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, ContactShadows, Html } from '@react-three/drei';
import * as THREE from 'three';

// Procedural Lathe profile for ceramic cup
function createCupProfile() {
  const points = [];
  // base to lip
  points.push(new THREE.Vector2(0, 0));
  points.push(new THREE.Vector2(0.9, 0));
  points.push(new THREE.Vector2(0.95, 0.1));
  points.push(new THREE.Vector2(1.15, 0.6));
  points.push(new THREE.Vector2(1.4, 1.4));
  points.push(new THREE.Vector2(1.6, 2.0));
  // rim
  points.push(new THREE.Vector2(1.58, 2.06));
  points.push(new THREE.Vector2(1.52, 2.0));
  // inner wall
  points.push(new THREE.Vector2(1.33, 1.4));
  points.push(new THREE.Vector2(1.08, 0.6));
  points.push(new THREE.Vector2(0.85, 0.15));
  points.push(new THREE.Vector2(0, 0.15));
  return points;
}

// Procedural Saucer profile
function createSaucerProfile() {
  const points = [];
  points.push(new THREE.Vector2(0, 0));
  points.push(new THREE.Vector2(1.8, 0));
  points.push(new THREE.Vector2(2.1, 0.15));
  points.push(new THREE.Vector2(2.6, 0.45));
  points.push(new THREE.Vector2(2.56, 0.5));
  points.push(new THREE.Vector2(2.0, 0.2));
  points.push(new THREE.Vector2(0, 0.12));
  return points;
}

// Exploded Ceramic Cup & Coffee Rig
function CupAssembly({ explodedProgress = 0, scrollProgress = 0, mousePos = { x: 0, y: 0 } }) {
  const groupRef = useRef();
  const saucerRef = useRef();
  const cupRef = useRef();
  const coffeeRef = useRef();
  const cremaRef = useRef();
  const microfoamRef = useRef();
  const handleRef = useRef();

  // Reusable lathe profiles
  const cupPoints = useMemo(() => createCupProfile(), []);
  const saucerPoints = useMemo(() => createSaucerProfile(), []);

  // Ceramic material
  const ceramicMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#eae2d3'),
        roughness: 0.28,
        metalness: 0.04,
        clearcoat: 0.8,
        clearcoatRoughness: 0.12,
        reflectivity: 0.9,
      }),
    []
  );

  // Coffee liquid material with warm amber absorption
  const espressoMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#2b170c'),
        roughness: 0.18,
        metalness: 0.1,
      }),
    []
  );

  const cremaMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#b88144'),
        roughness: 0.65,
        metalness: 0.05,
      }),
    []
  );

  const foamMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#fdfcf7'),
        roughness: 0.9,
        metalness: 0.0,
      }),
    []
  );

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // Smooth idle breathing and mouse parallax
    const targetX = mousePos.x * 0.45;
    const targetY = mousePos.y * 0.35;
    groupRef.current.rotation.y = THREE.MathUtils.damp(
      groupRef.current.rotation.y,
      targetX + scrollProgress * Math.PI * 0.65,
      3,
      delta
    );
    groupRef.current.rotation.x = THREE.MathUtils.damp(
      groupRef.current.rotation.x,
      targetY + 0.25 - scrollProgress * 0.2,
      3,
      delta
    );

    // Staggered Exploded view separation
    const exp = Math.min(Math.max(explodedProgress, 0), 1);

    if (saucerRef.current) {
      saucerRef.current.position.y = -exp * 1.8;
      saucerRef.current.rotation.z = exp * 0.15;
    }
    if (cupRef.current) {
      cupRef.current.position.y = 0;
    }
    if (coffeeRef.current) {
      coffeeRef.current.position.y = 1.35 + exp * 1.1;
      coffeeRef.current.scale.setScalar(1 + exp * 0.08);
    }
    if (cremaRef.current) {
      cremaRef.current.position.y = 1.48 + exp * 2.1;
      cremaRef.current.rotation.y += delta * 0.2;
    }
    if (microfoamRef.current) {
      microfoamRef.current.position.y = 1.6 + exp * 3.2;
      microfoamRef.current.rotation.z = -exp * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.6, 0]}>
      {/* Saucer */}
      <group ref={saucerRef}>
        <mesh material={ceramicMat} castShadow receiveShadow>
          <latheGeometry args={[saucerPoints, 48]} />
        </mesh>
      </group>

      {/* Cup Body & Handle */}
      <group ref={cupRef}>
        <mesh material={ceramicMat} castShadow receiveShadow>
          <latheGeometry args={[cupPoints, 56]} />
        </mesh>
        {/* Handle */}
        <mesh
          ref={handleRef}
          material={ceramicMat}
          position={[1.5, 1.15, 0]}
          rotation={[0, 0, Math.PI / 12]}
          castShadow
        >
          <torusGeometry args={[0.55, 0.14, 16, 32, Math.PI * 1.1]} />
        </mesh>
      </group>

      {/* Liquid Coffee Body */}
      <mesh ref={coffeeRef} position={[0, 1.35, 0]} material={espressoMat}>
        <cylinderGeometry args={[1.32, 1.05, 1.1, 40]} />
        {explodedProgress > 0.4 && (
          <Html position={[1.8, 0, 0]} center distanceFactor={10} className="pointer-events-none select-none">
            <div className="px-2.5 py-1 rounded-full liquid-glass text-[10px] tracking-widest font-mono uppercase text-[#b8934f] whitespace-nowrap shadow-lg">
              9-Bar Espresso
            </div>
          </Html>
        )}
      </mesh>

      {/* Crema Layer */}
      <mesh ref={cremaRef} position={[0, 1.48, 0]} rotation={[-Math.PI / 2, 0, 0]} material={cremaMat}>
        <circleGeometry args={[1.35, 40]} />
        {explodedProgress > 0.4 && (
          <Html position={[1.8, 0, 0]} center distanceFactor={10} className="pointer-events-none select-none">
            <div className="px-2.5 py-1 rounded-full liquid-glass text-[10px] tracking-widest font-mono uppercase text-[#b8934f] whitespace-nowrap shadow-lg">
              Golden Crema
            </div>
          </Html>
        )}
      </mesh>

      {/* Micro-foam Latte Art Disk */}
      <mesh ref={microfoamRef} position={[0, 1.6, 0]} rotation={[-Math.PI / 2, 0, 0]} material={foamMat}>
        <circleGeometry args={[1.15, 36]} />
        {explodedProgress > 0.4 && (
          <Html position={[1.8, 0, 0]} center distanceFactor={10} className="pointer-events-none select-none">
            <div className="px-2.5 py-1 rounded-full liquid-glass text-[10px] tracking-widest font-mono uppercase text-[#b8934f] whitespace-nowrap shadow-lg">
              Steamed Velvet Foam
            </div>
          </Html>
        )}
      </mesh>
    </group>
  );
}

function createParticleData(count) {
  const temp = [];
  for (let i = 0; i < count; i++) {
    const s1 = Math.sin(i * 997.1) * 10000;
    const r1 = s1 - Math.floor(s1);
    const s2 = Math.sin(i * 353.7) * 10000;
    const r2 = s2 - Math.floor(s2);
    const s3 = Math.sin(i * 617.3) * 10000;
    const r3 = s3 - Math.floor(s3);
    const s4 = Math.sin(i * 883.9) * 10000;
    const r4 = s4 - Math.floor(s4);

    temp.push({
      x: (r1 - 0.5) * 7,
      y: r2 * 6 - 1,
      z: (r3 - 0.5) * 5,
      speed: 0.2 + r4 * 0.4,
      rotSpeed: (r1 - 0.5) * 1.5,
      scale: 0.08 + r2 * 0.08,
    });
  }
  return temp;
}

// Instanced Floating Roasted Beans / Steam Particles (Single draw call)
function InstancedParticles({ count = 35 }) {
  const meshRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const particles = useMemo(() => createParticleData(count), [count]);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    particles.forEach((p, i) => {
      p.y += p.speed * delta;
      if (p.y > 5.5) p.y = -1.5;

      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.x += p.rotSpeed * delta;
      dummy.rotation.y += p.rotSpeed * 0.7 * delta;
      dummy.scale.set(p.scale * 1.3, p.scale * 0.8, p.scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      {/* Ellipsoid bean geometry */}
      <sphereGeometry args={[1, 10, 10]} />
      <meshStandardMaterial color="#3d2314" roughness={0.7} />
    </instancedMesh>
  );
}

// Camera path tied to scroll
function CameraController({ scrollProgress = 0 }) {
  const { camera } = useThree();

  useFrame((state, delta) => {
    // Smooth camera orbit and push-in
    const targetZ = 6.2 - scrollProgress * 2.2;
    const targetY = 1.4 + scrollProgress * 0.8;
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 2.5, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 2.5, delta);
    camera.lookAt(0, 0.4, 0);
  });

  return null;
}

// Error Boundary for WebGL fallback
class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(err) {
    console.warn('Three.js canvas fallback triggered:', err);
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

// Procedural SVG Cup Fallback
function SVGCupFallback() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center opacity-40">
      <svg className="w-64 h-64 animate-pulse" viewBox="0 0 100 100" fill="none">
        <ellipse cx="50" cy="75" rx="35" ry="8" fill="#b8934f" opacity="0.3" />
        <path d="M25 40 C25 65, 75 65, 75 40 Z" fill="#eae2d3" stroke="#b8934f" strokeWidth="2" />
        <path d="M72 45 C82 45, 84 55, 74 58" stroke="#b8934f" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="50" cy="40" rx="25" ry="5" fill="#2b170c" />
      </svg>
    </div>
  );
}

export default function Scene3D({
  explodedProgress = 0,
  scrollProgress = 0,
  reduceMotion = false,
  isHome = true,
}) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePos({ x, y });
    };

    const handleVisibility = () => {
      setIsVisible(!document.hidden);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  if (reduceMotion || !isVisible) {
    return <SVGCupFallback />;
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden transition-opacity duration-1000"
      style={{
        opacity: isHome ? 1 : 0.45,
      }}
    >
      <WebGLErrorBoundary fallback={<SVGCupFallback />}>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 1.5, 6.2], fov: 42 }}
          gl={{
            powerPreference: 'high-performance',
            antialias: true,
            alpha: true,
          }}
        >
          <CameraController scrollProgress={scrollProgress} />

          {/* Luxury Studio Environment Lighting */}
          <ambientLight intensity={0.8} />
          <directionalLight
            position={[4, 7, 5]}
            intensity={1.5}
            color="#fff8ed"
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <directionalLight position={[-4, 3, -3]} intensity={0.5} color="#d9a05b" />
          <pointLight position={[0, -2, 2]} intensity={0.4} color="#b8934f" />

          {/* Floating Cup with Exploded Assembly */}
          <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.4}>
            <CupAssembly
              explodedProgress={explodedProgress}
              scrollProgress={scrollProgress}
              mousePos={mousePos}
            />
          </Float>

          {/* Instanced floating roast coffee beans */}
          <InstancedParticles count={28} />

          {/* Ground Soft Contact Shadow */}
          <ContactShadows
            position={[0, -2.4, 0]}
            opacity={0.45}
            scale={8}
            blur={2.5}
            far={4}
            color="#24211d"
          />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
