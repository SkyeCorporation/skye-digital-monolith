import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

// Brand colours as the scene's materials need them (three.js takes hex, not CSS tokens).
const OBSIDIAN = "#08070D";
const TITANIUM = "#55545f";
const SMOKED = "#14131c";
const PURPLE = "#9B70F2";
const LAVENDER = "#C9B7F4";
const BLUE = "#697BCE";

const RACKS_PER_ROW = 12;
const LIGHTS_PER_RACK = 5;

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
    scene.environmentIntensity = 0.2;
    return () => {
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
}

function Monolith() {
  return (
    <group>
      <mesh position={[0, 7, 0]}>
        <boxGeometry args={[2.2, 14, 2.2]} />
        <meshStandardMaterial color={TITANIUM} metalness={1} roughness={0.36} />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 1.45, 5.25, -0.1]}>
          <boxGeometry args={[0.55, 10.5, 2.7]} />
          <meshStandardMaterial color={SMOKED} metalness={0.9} roughness={0.18} />
        </mesh>
      ))}
      {/* The recess and the slit of light inside it */}
      <mesh position={[0, 7, 1.105]}>
        <boxGeometry args={[0.46, 14, 0.02]} />
        <meshStandardMaterial color="#1b1530" metalness={0.6} roughness={0.5} />
      </mesh>
      <mesh position={[0, 7, 1.125]}>
        <boxGeometry args={[0.05, 13.7, 0.02]} />
        <meshBasicMaterial color={PURPLE} toneMapped={false} />
      </mesh>
      {/* The slit's light pooled on the floor */}
      <mesh position={[0, 0.012, 8]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.5, 14]} />
        <meshBasicMaterial
          color={PURPLE}
          transparent
          opacity={0.16}
          depthWrite={false}
          toneMapped={false}
          polygonOffset
          polygonOffsetFactor={-1}
          polygonOffsetUnits={-1}
        />
      </mesh>
    </group>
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
        const h = 3.2 + rand() * 2.4;
        const x = side * (5 + (i % 2) * 0.25);
        const z = 5 - i * 3.6;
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
        <meshBasicMaterial color={BLUE} toneMapped={false} />
      </instancedMesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[160, 160]} />
        <meshStandardMaterial color="#07060b" metalness={0.9} roughness={0.24} />
      </mesh>
    </group>
  );
}

/** Dust hanging in the hall's air, drifting slowly: the only thing that moves on its own. */
function Dust({ still }: { still: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const rand = seeded(23);
    const a = new Float32Array(160 * 3);
    for (let i = 0; i < 160; i++) {
      a[i * 3] = (rand() - 0.5) * 16;
      a[i * 3 + 1] = rand() * 12;
      a[i * 3 + 2] = (rand() - 0.5) * 16 + 2;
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

/** The camera: approaches and rises with the scroll, and leans a little toward the pointer. */
function Rig({ still, onReady }: { still: boolean; onReady: () => void }) {
  const pointer = useRef({ x: 0, y: 0 });
  const look = useRef(new THREE.Vector3(0, 4.4, 0));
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
    const p = still
      ? 0
      : Math.min(1.2, Math.max(0, window.scrollY / Math.max(1, window.innerHeight)));
    const portrait = size.width < size.height;
    const px = still ? 0 : pointer.current.x;
    const py = still ? 0 : pointer.current.y;
    // On wide screens the monolith stands right of centre, leaving the dark for the headline.
    const aside = portrait ? 0 : -2.6;
    const x = aside * 0.35 + px * 0.7;
    const y = 1.5 + p * 4.2 - py * 0.25;
    const z = (portrait ? 17 : 11.5) - p * 5;
    const k = first.current ? 1 : 1 - Math.exp(-3 * dt);
    camera.position.x += (x - camera.position.x) * k;
    camera.position.y += (y - camera.position.y) * k;
    camera.position.z += (z - camera.position.z) * k;
    look.current.y += (4.6 + p * 3.2 - look.current.y) * k;
    look.current.x = aside;
    camera.lookAt(look.current);
    if (glow.current && !still) glow.current.intensity = 46 + Math.sin(clock.elapsedTime * 0.8) * 7;
    if (first.current) {
      first.current = false;
      onReady();
    }
  });

  return (
    <pointLight
      ref={glow}
      position={[0, 4.5, 3.2]}
      color={PURPLE}
      intensity={46}
      distance={20}
      decay={2}
    />
  );
}

export default function MonolithScene({
  active,
  still,
  onReady,
}: {
  /** False while the hero is off screen: the scene stops drawing. */
  active: boolean;
  /** True under reduced motion: one composed frame, no movement. */
  still: boolean;
  onReady: () => void;
}) {
  return (
    <Canvas
      frameloop={active && !still ? "always" : "demand"}
      dpr={[1, 1.5]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      camera={{ fov: 38, near: 0.5, far: 90, position: [0, 1.5, 11.5] }}
    >
      <color attach="background" args={[OBSIDIAN]} />
      <fog attach="fog" args={[OBSIDIAN, 12, 50]} />
      <Reflections />
      <directionalLight position={[-7, 11, 8]} intensity={0.85} color="#cdd2ff" />
      <pointLight position={[0, 12, 3.4]} color={PURPLE} intensity={30} distance={16} decay={2} />
      <Monolith />
      <Hall />
      <Dust still={still} />
      <Rig still={still} onReady={onReady} />
    </Canvas>
  );
}
