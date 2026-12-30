import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

// Brand colours as the scene's materials need them (three.js takes hex, not CSS tokens).
const OBSIDIAN = "#08070D";
const TITANIUM = "#5d5c69";
const PURPLE = "#9B70F2";
const LAVENDER = "#C9B7F4";
const BLUE = "#5F7DF0";
const CYAN = "#5FD8E6";
const SEAMS = [PURPLE, BLUE, CYAN];

const SLABS = 9;
const SLAB_H = 1.25;
const SLAB_GAP = 0.17;
const RACKS_PER_ROW = 10;
const LIGHTS_PER_RACK = 5;
const STREAMS = 220;

// Deterministic pseudo-random numbers, so the hall is the same on every visit.
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** A soft studio reflection so the metal has something to mirror; built locally, nothing fetched. */
function Reflections() {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = 0.28;
    return () => {
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
}

/** The monolith: nine titanium slabs on one axis, each turning against its neighbours, light in every seam. */
function Monolith({ still, progress }: { still: boolean; progress: () => number }) {
  const slabs = useRef<(THREE.Group | null)[]>([]);
  const rings = useRef<(THREE.Mesh | null)[]>([]);

  useFrame(({ clock }) => {
    const t = still ? 0 : clock.elapsedTime;
    const p = still ? 0 : progress();
    slabs.current.forEach((g, i) => {
      if (g) g.rotation.y = Math.sin(t * 0.42 - i * 0.55) * 0.5 + p * (i - 4) * 0.3;
    });
    rings.current.forEach((r, i) => {
      if (!r) return;
      r.rotation.z = t * (0.16 + i * 0.07) * (i % 2 ? -1 : 1) + p * 1.4;
      r.rotation.x = Math.PI / 2 + Math.sin(t * 0.3 + i * 2) * 0.22;
    });
  });

  return (
    <group>
      {Array.from({ length: SLABS }, (_, i) => (
        <group
          key={i}
          ref={(g) => {
            slabs.current[i] = g;
          }}
          position={[0, SLAB_H / 2 + 0.2 + i * (SLAB_H + SLAB_GAP), 0]}
        >
          <mesh>
            <boxGeometry args={[2.3, SLAB_H, 2.3]} />
            <meshStandardMaterial color={TITANIUM} metalness={1} roughness={0.32} />
          </mesh>
          <mesh position={[0, -(SLAB_H + SLAB_GAP) / 2, 0]}>
            <boxGeometry args={[1.9, SLAB_GAP * 0.5, 1.9]} />
            <meshBasicMaterial color={SEAMS[i % SEAMS.length] ?? PURPLE} toneMapped={false} />
          </mesh>
        </group>
      ))}
      {[3.4, 7, 10.4].map((y, i) => (
        <mesh
          key={y}
          ref={(m) => {
            rings.current[i] = m;
          }}
          position={[0, y, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <torusGeometry args={[3.1 + i * 0.35, 0.03, 6, 4]} />
          {i === 1 ? (
            <meshBasicMaterial color={CYAN} toneMapped={false} />
          ) : (
            <meshStandardMaterial color="#b9b6c8" metalness={1} roughness={0.25} />
          )}
        </mesh>
      ))}
    </group>
  );
}

/** Columns of falling light around the monolith: data in transit. */
function Streams({ still }: { still: boolean }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const data = useMemo(() => {
    const rand = seeded(41);
    return Array.from({ length: STREAMS }, () => {
      const a = rand() * Math.PI * 2;
      const r = 4.6 + rand() * 15;
      return {
        x: Math.cos(a) * r,
        z: Math.sin(a) * r,
        speed: 1.4 + rand() * 3.6,
        len: 0.35 + rand() * 1.5,
        phase: rand() * 18,
        tint: rand(),
      };
    });
  }, []);
  const m = useMemo(() => new THREE.Object3D(), []);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const c = new THREE.Color();
    data.forEach((d, i) => {
      c.set(d.tint < 0.45 ? PURPLE : d.tint < 0.8 ? BLUE : CYAN);
      mesh.setColorAt(i, c);
    });
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [data]);

  useFrame(({ clock }) => {
    const mesh = ref.current;
    if (!mesh) return;
    const t = still ? 0 : clock.elapsedTime;
    data.forEach((d, i) => {
      m.position.set(d.x, 17 - ((t * d.speed + d.phase) % 18), d.z);
      m.scale.set(1, d.len, 1);
      m.updateMatrix();
      mesh.setMatrixAt(i, m.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, STREAMS]} frustumCulled={false}>
      <boxGeometry args={[0.028, 1, 0.028]} />
      <meshBasicMaterial toneMapped={false} transparent opacity={0.85} />
    </instancedMesh>
  );
}

function Hall() {
  const racks = useRef<THREE.InstancedMesh>(null);
  const lights = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const rand = seeded(7);
    const m = new THREE.Object3D();
    let r = 0;
    let l = 0;
    for (const side of [-1, 1]) {
      for (let i = 0; i < RACKS_PER_ROW; i++) {
        const h = 3.2 + rand() * 2.6;
        const x = side * (8 + (i % 2) * 0.3);
        const z = 9 - i * 3.6;
        m.position.set(x, h / 2, z);
        m.scale.set(1.3, h, 2.6);
        m.updateMatrix();
        racks.current?.setMatrixAt(r++, m.matrix);
        for (let k = 0; k < LIGHTS_PER_RACK; k++) {
          m.position.set(x - side * 0.66, 0.5 + rand() * (h - 0.9), z + (rand() - 0.5) * 2.2);
          m.scale.set(1, 1, 1);
          m.updateMatrix();
          lights.current?.setMatrixAt(l++, m.matrix);
        }
      }
    }
    if (racks.current) racks.current.instanceMatrix.needsUpdate = true;
    if (lights.current) lights.current.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <group>
      <instancedMesh
        ref={racks}
        args={[undefined, undefined, RACKS_PER_ROW * 2]}
        frustumCulled={false}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#0e0d15" metalness={0.8} roughness={0.42} />
      </instancedMesh>
      <instancedMesh
        ref={lights}
        args={[undefined, undefined, RACKS_PER_ROW * 2 * LIGHTS_PER_RACK]}
        frustumCulled={false}
      >
        <boxGeometry args={[0.02, 0.05, 0.16]} />
        <meshBasicMaterial color={CYAN} toneMapped={false} />
      </instancedMesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[160, 160]} />
        <meshStandardMaterial color="#07060b" metalness={0.9} roughness={0.24} />
      </mesh>
      {/* The floor's survey grid, lifted clear of the floor so the two never share a plane */}
      <gridHelper args={[120, 48, "#3a2f72", "#1d1a36"]} position={[0, 0.03, 0]} />
    </group>
  );
}

/** Dust hanging in the hall's air, drifting slowly. */
function Dust({ still }: { still: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const rand = seeded(23);
    const a = new Float32Array(160 * 3);
    for (let i = 0; i < 160; i++) {
      a[i * 3] = (rand() - 0.5) * 18;
      a[i * 3 + 1] = rand() * 13;
      a[i * 3 + 2] = (rand() - 0.5) * 18;
    }
    return a;
  }, []);
  useFrame(({ clock }) => {
    if (still || !ref.current) return;
    const t = clock.elapsedTime;
    ref.current.position.y = Math.sin(t * 0.12) * 0.35;
    ref.current.rotation.y = t * 0.012;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={LAVENDER}
        size={0.035}
        transparent
        opacity={0.45}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

/** The camera: circles the monolith and climbs it as the page scrolls, and leans toward the pointer. */
function Rig({
  still,
  progress,
  onReady,
}: {
  still: boolean;
  progress: () => number;
  onReady: () => void;
}) {
  const pointer = useRef({ x: 0, y: 0 });
  const look = useRef(new THREE.Vector3(0, 5.6, 0));
  const glow = useRef<THREE.PointLight>(null);
  const first = useRef(true);

  useEffect(() => {
    if (still) return;
    const move = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [still]);

  useFrame(({ camera, clock, size }, delta) => {
    const dt = Math.min(delta, 0.05);
    const p = still ? 0 : progress();
    const portrait = size.width < size.height;
    const px = still ? 0 : pointer.current.x;
    const py = still ? 0 : pointer.current.y;
    // On wide screens the monolith stands right of centre at first, leaving the dark for the headline.
    const aside = portrait ? 0 : -3 * (1 - p);
    const angle = -0.45 + p * 2.1 + px * 0.14;
    const radius = (portrait ? 20 : 13.5) - p * (portrait ? 7.5 : 5);
    const x = Math.sin(angle) * radius + aside * 0.4;
    const y = 2.4 + p * 7.5 - py * 0.3;
    const z = Math.cos(angle) * radius;
    const k = first.current ? 1 : 1 - Math.exp(-3.2 * dt);
    camera.position.x += (x - camera.position.x) * k;
    camera.position.y += (y - camera.position.y) * k;
    camera.position.z += (z - camera.position.z) * k;
    look.current.x += (aside - look.current.x) * k;
    look.current.y += (5.6 + p * 2.4 - look.current.y) * k;
    camera.lookAt(look.current);
    if (glow.current && !still) glow.current.intensity = 50 + Math.sin(clock.elapsedTime * 0.8) * 9;
    if (first.current) {
      first.current = false;
      onReady();
    }
  });

  return (
    <pointLight
      ref={glow}
      position={[0, 4.5, 3.6]}
      color={PURPLE}
      intensity={50}
      distance={22}
      decay={2}
    />
  );
}

export default function MonolithScene({
  active,
  still,
  progress,
  onReady,
}: {
  /** False while the hero is off screen: the scene stops drawing. */
  active: boolean;
  /** True under reduced motion: one composed frame, no movement. */
  still: boolean;
  /** How far the reader has scrolled through the hero, 0 to 1. */
  progress: () => number;
  onReady: () => void;
}) {
  return (
    <Canvas
      frameloop={active && !still ? "always" : "demand"}
      dpr={[1, 1.5]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      camera={{ fov: 38, near: 0.5, far: 90, position: [-6, 2.4, 12] }}
    >
      <color attach="background" args={[OBSIDIAN]} />
      <fog attach="fog" args={[OBSIDIAN, 14, 52]} />
      <Reflections />
      <directionalLight position={[-7, 11, 8]} intensity={0.9} color="#cdd2ff" />
      <pointLight position={[0, 13, 3.4]} color={BLUE} intensity={34} distance={18} decay={2} />
      <pointLight position={[-4.5, 6, -3.5]} color={CYAN} intensity={26} distance={16} decay={2} />
      <Monolith still={still} progress={progress} />
      <Streams still={still} />
      <Hall />
      <Dust still={still} />
      <Rig still={still} progress={progress} onReady={onReady} />
    </Canvas>
  );
}
