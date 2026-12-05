'use client';

import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/* ───────────── Aurora background: domain-warped fbm in a fullscreen shader ───────────── */

const auroraVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const auroraFragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uRes;
  uniform vec2 uMouse;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0; float a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.02; a *= 0.5; }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    vec2 p = (uv - 0.5) * vec2(uRes.x / uRes.y, 1.0);
    float t = uTime * 0.045;

    vec2 q = vec2(fbm(p * 1.6 + t), fbm(p * 1.6 - t + 3.1));
    vec2 r = vec2(fbm(p * 1.4 + q * 1.8 + vec2(1.7, 9.2) + t * 1.4),
                  fbm(p * 1.4 + q * 1.8 + vec2(8.3, 2.8) - t));
    float f = fbm(p * 1.2 + r * 1.6 + uMouse * 0.25);

    vec3 base = vec3(0.039);
    vec3 violet = vec3(0.486, 0.361, 1.0);
    vec3 deep = vec3(0.22, 0.12, 0.62);
    vec3 cyan = vec3(0.25, 0.55, 1.0);

    vec3 col = mix(base, deep, smoothstep(0.35, 0.85, f));
    col = mix(col, violet, smoothstep(0.62, 0.95, f) * 0.75);
    col += cyan * smoothstep(0.7, 1.0, r.y) * 0.12;

    // Keep the glow in the upper-right, fade to black at the edges & bottom
    float glow = smoothstep(1.25, 0.1, length(p - vec2(0.35, 0.28) - uMouse * 0.06));
    col = mix(base, col, glow * 0.85);
    col *= smoothstep(0.0, 0.45, uv.y) * 0.75 + 0.25;

    gl_FragColor = vec4(col, 1.0);
  }
`;

function Aurora() {
  const material = useRef<THREE.ShaderMaterial>(null);
  const { size, viewport } = useThree();
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uRes: { value: new THREE.Vector2(1, 1) },
      uMouse: { value: new THREE.Vector2(0, 0) },
    }),
    [],
  );

  useFrame((state, delta) => {
    if (!material.current) return;
    const u = material.current.uniforms;
    u.uTime.value += delta;
    u.uRes.value.set(size.width * viewport.dpr, size.height * viewport.dpr);
    u.uMouse.value.lerp(new THREE.Vector2(state.pointer.x, state.pointer.y), 0.03);
  });

  return (
    <mesh frustumCulled={false} renderOrder={-1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={material}
        vertexShader={auroraVertex}
        fragmentShader={auroraFragment}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}

/* ───────────── Particle wave field ───────────── */

const pointsVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uMouse;
  attribute float aRandom;
  varying float vAlpha;

  void main() {
    vec3 p = position;
    float d = length(p.xz - vec2(uMouse.x * 6.0, -uMouse.y * 3.0));
    p.y += sin(p.x * 0.45 + uTime * 0.6) * 0.45
         + cos(p.z * 0.55 + uTime * 0.45) * 0.35
         + exp(-d * 0.45) * 0.9;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (2.2 + aRandom * 2.2) * uPixelRatio * (8.0 / -mv.z);
    vAlpha = smoothstep(-26.0, -4.0, mv.z) * (0.35 + aRandom * 0.65);
  }
`;

const pointsFragment = /* glsl */ `
  precision highp float;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    vec3 col = mix(vec3(0.64, 0.55, 1.0), vec3(1.0), 0.25);
    gl_FragColor = vec4(col, a * vAlpha);
  }
`;

/** Deterministic pseudo-random in [0, 1) — keeps render pure. */
const rand = (i: number) => {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

function WaveField({ density }: { density: number }) {
  const { gl } = useThree();
  const group = useRef<THREE.Group>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const { positions, randoms } = useMemo(() => {
    const cols = Math.round(90 * density);
    const rows = Math.round(48 * density);
    const pos = new Float32Array(cols * rows * 3);
    const rnd = new Float32Array(cols * rows);
    let i = 0;
    for (let x = 0; x < cols; x++) {
      for (let z = 0; z < rows; z++) {
        pos[i * 3] = (x / (cols - 1) - 0.5) * 34;
        pos[i * 3 + 1] = 0;
        pos[i * 3 + 2] = -(z / (rows - 1)) * 24 + 2;
        rnd[i] = rand(i + 1);
        i++;
      }
    }
    return { positions: pos, randoms: rnd };
  }, [density]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
      uMouse: { value: new THREE.Vector2(0, 0) },
    }),
    [gl],
  );

  useFrame((state, delta) => {
    if (!material.current) return;
    const u = material.current.uniforms;
    u.uTime.value += delta;
    u.uMouse.value.lerp(new THREE.Vector2(state.pointer.x, state.pointer.y), 0.05);
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, state.pointer.x * 0.08, 0.04);
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -state.pointer.y * 0.04, 0.04);
    }
  });

  return (
    <group ref={group} position={[0, -3.2, 0]}>
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-aRandom" args={[randoms, 1]} />
        </bufferGeometry>
        <shaderMaterial
          ref={material}
          vertexShader={pointsVertex}
          fragmentShader={pointsFragment}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

export default function HeroScene({ paused, onReady }: { paused: boolean; onReady?: () => void }) {
  const density = useMemo(() => (window.innerWidth < 768 ? 0.55 : 1), []);
  return (
    <Canvas
      frameloop={paused ? 'never' : 'always'}
      dpr={[1, 1.5]}
      onCreated={() => requestAnimationFrame(() => onReady?.())}
      camera={{ position: [0, 1.2, 8], fov: 55, near: 0.1, far: 60 }}
      gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
      eventSource={typeof document !== 'undefined' ? document.body : undefined}
      eventPrefix="client"
    >
      <Aurora />
      <WaveField density={density} />
    </Canvas>
  );
}
