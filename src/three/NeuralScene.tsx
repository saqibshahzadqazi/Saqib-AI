import {useMemo, useRef} from "react";
import {useFrame, useThree} from "@react-three/fiber";
import {Float, MeshDistortMaterial} from "@react-three/drei";
import * as THREE from "three";

const CYAN = new THREE.Color("#22d3ee");
const VIOLET = new THREE.Color("#a855f7");

/**
 * Evenly distributes `count` points over a sphere using the Fibonacci lattice —
 * gives a far more organic look than random scatter, which clumps.
 */
function fibonacciSphere(count: number, radius: number): THREE.Vector3[] {
  const points: THREE.Vector3[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const y = count === 1 ? 0 : 1 - (i / (count - 1)) * 2;
    const ringRadius = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    points.push(
      new THREE.Vector3(Math.cos(theta) * ringRadius, y, Math.sin(theta) * ringRadius).multiplyScalar(radius)
    );
  }
  return points;
}

type NetworkProps = {
  nodeCount: number;
  radius: number;
  linkDistance: number;
};

/**
 * The node cloud plus the synapse lines between neighbours.
 * Node positions are fixed, so the link geometry is built once and only the
 * per-instance scale animates — that keeps the per-frame cost near zero.
 */
function Network({nodeCount, radius, linkDistance}: NetworkProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const nodes = useMemo(() => fibonacciSphere(nodeCount, radius), [nodeCount, radius]);

  /** Per-node phase offset so the pulse travels rather than blinking in unison. */
  const phases = useMemo(() => nodes.map((_, i) => (i * 0.618) % (Math.PI * 2)), [nodes]);

  const linkGeometry = useMemo(() => {
    const positions: number[] = [];
    const colors: number[] = [];
    const scratch = new THREE.Color();

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const distance = nodes[i].distanceTo(nodes[j]);
        if (distance > linkDistance) continue;

        // Fade each strand out as it approaches the cutoff length.
        const strength = 1 - distance / linkDistance;
        positions.push(nodes[i].x, nodes[i].y, nodes[i].z, nodes[j].x, nodes[j].y, nodes[j].z);

        scratch.copy(CYAN).lerp(VIOLET, (nodes[i].y / radius + 1) / 2).multiplyScalar(strength);
        colors.push(scratch.r, scratch.g, scratch.b, scratch.r, scratch.g, scratch.b);
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    return geometry;
  }, [nodes, linkDistance, radius]);

  const nodeColors = useMemo(() => {
    const array = new Float32Array(nodes.length * 3);
    const scratch = new THREE.Color();
    nodes.forEach((node, i) => {
      scratch.copy(CYAN).lerp(VIOLET, (node.y / radius + 1) / 2);
      array.set([scratch.r, scratch.g, scratch.b], i * 3);
    });
    return array;
  }, [nodes, radius]);

  useFrame(({clock}) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const t = clock.elapsedTime;
    for (let i = 0; i < nodes.length; i++) {
      const pulse = 0.72 + Math.sin(t * 1.6 + phases[i]) * 0.28;
      dummy.position.copy(nodes[i]);
      dummy.scale.setScalar(pulse);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <instancedMesh ref={meshRef} args={[undefined, undefined, nodes.length]}>
        <sphereGeometry args={[0.055, 12, 12]}>
          <instancedBufferAttribute attach="attributes-color" args={[nodeColors, 3]} />
        </sphereGeometry>
        <meshBasicMaterial vertexColors toneMapped={false} />
      </instancedMesh>

      <lineSegments geometry={linkGeometry}>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.42}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </lineSegments>
    </group>
  );
}

/** The distorted glass core at the centre of the network. */
function Core() {
  return (
    <Float speed={1.4} rotationIntensity={0.5} floatIntensity={0.8}>
      <mesh>
        <icosahedronGeometry args={[0.95, 12]} />
        {/* Low emissive + mid metalness keeps this reading as a dark glassy
            core lit by the scene, rather than a flat glowing ball. */}
        <MeshDistortMaterial
          color="#0a1730"
          emissive="#22d3ee"
          emissiveIntensity={0.16}
          roughness={0.22}
          metalness={0.5}
          distort={0.38}
          speed={1.6}
        />
      </mesh>

      {/* Wireframe shell that counter-rotates against the solid core. */}
      <mesh scale={1.22}>
        <icosahedronGeometry args={[0.95, 1]} />
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.28} toneMapped={false} />
      </mesh>
    </Float>
  );
}

/** Sparse dust drifting in the space around the network. */
function Dust({count}: {count: number}) {
  const ref = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Sample a spherical shell so dust never spawns inside the core.
      const r = 3.4 + Math.random() * 5.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions.set(
        [r * Math.sin(phi) * Math.cos(theta), r * Math.sin(phi) * Math.sin(theta), r * Math.cos(phi)],
        i * 3
      );
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    return g;
  }, [count]);

  useFrame(({clock}) => {
    if (ref.current) ref.current.rotation.y = clock.elapsedTime * 0.028;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.035}
        color="#8fd8ff"
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export type NeuralSceneProps = {
  /** Scales geometry density down on small screens. */
  quality: "low" | "high";
  /** When true the scene holds still apart from a very slow drift. */
  calm: boolean;
};

export default function NeuralScene({quality, calm}: NeuralSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const {viewport} = useThree();

  const config =
    quality === "high"
      ? {nodeCount: 110, radius: 2.5, linkDistance: 0.92, dust: 420}
      : {nodeCount: 58, radius: 2.3, linkDistance: 1.05, dust: 160};

  useFrame(({clock, pointer}, delta) => {
    const group = groupRef.current;
    if (!group) return;

    // Continuous slow spin, plus a springy tilt that follows the pointer.
    group.rotation.y += delta * (calm ? 0.04 : 0.11);

    if (!calm) {
      const targetX = pointer.y * 0.28;
      const targetZ = -pointer.x * 0.16;
      group.rotation.x += (targetX - group.rotation.x) * 0.045;
      group.rotation.z += (targetZ - group.rotation.z) * 0.045;
      group.position.y = Math.sin(clock.elapsedTime * 0.6) * 0.08;
    }
  });

  // Shrink the whole rig on narrow viewports so it never overflows the hero.
  const scale = Math.min(1, Math.max(0.62, viewport.width / 9));

  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[4, 5, 4]} intensity={55} color="#22d3ee" distance={22} decay={2} />
      <pointLight position={[-5, -3, 2]} intensity={45} color="#a855f7" distance={22} decay={2} />
      <pointLight position={[0, 0, 6]} intensity={18} color="#ffffff" distance={18} decay={2} />

      <group ref={groupRef} scale={scale}>
        <Core />
        <Network nodeCount={config.nodeCount} radius={config.radius} linkDistance={config.linkDistance} />
      </group>

      <Dust count={config.dust} />
    </>
  );
}
