import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function NeuralCore() {
  const group = useRef<THREE.Group>(null!)
  const outerRing = useRef<THREE.Mesh>(null!)
  const innerRing = useRef<THREE.Mesh>(null!)

  const { particlePositions, lineGeo } = useMemo(() => {
    const count = 90
    const pts: THREE.Vector3[] = []
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count)
      const theta = Math.PI * (1 + Math.sqrt(5)) * i
      const r = 1.85 + (i % 3) * 0.25
      pts.push(
        new THREE.Vector3(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi)
        )
      )
    }

    const posArray = new Float32Array(count * 3)
    pts.forEach((p, i) => {
      posArray[i * 3] = p.x
      posArray[i * 3 + 1] = p.y
      posArray[i * 3 + 2] = p.z
    })

    const edges: number[] = []
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < 1.15) {
          edges.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z)
        }
      }
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(edges, 3))
    return { particlePositions: posArray, lineGeo: geo }
  }, [])

  useFrame((state, dt) => {
    if (reduced) return
    const t = state.clock.elapsedTime
    const targetY = state.pointer.x * 0.65 + t * 0.14
    const targetX = -state.pointer.y * 0.45
    group.current.rotation.y += (targetY - group.current.rotation.y) * Math.min(1, dt * 3)
    group.current.rotation.x += (targetX - group.current.rotation.x) * Math.min(1, dt * 3)
    outerRing.current.rotation.z += dt * 0.22
    innerRing.current.rotation.x -= dt * 0.28
  })

  return (
    <Float speed={reduced ? 0 : 1.5} floatIntensity={0.5} rotationIntensity={0.2}>
      <group ref={group} position={[1.35, 0.05, 0]}>
        {/* Glowing neural mesh edges */}
        <lineSegments geometry={lineGeo}>
          <lineBasicMaterial color="#8B5CF6" transparent opacity={0.28} />
        </lineSegments>

        {/* Constellation nodes */}
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[particlePositions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial color="#22D3EE" size={0.075} sizeAttenuation transparent opacity={0.95} />
        </points>

        {/* Iridescent inner core */}
        <mesh>
          <icosahedronGeometry args={[0.92, 2]} />
          <meshPhysicalMaterial
            color="#1E1B4B"
            emissive="#4C1D95"
            emissiveIntensity={0.55}
            roughness={0.12}
            metalness={0.85}
            iridescence={1}
            iridescenceIOR={1.8}
            wireframe
          />
        </mesh>

        {/* Orbiting telemetry rings */}
        <mesh ref={outerRing} rotation={[Math.PI / 2.6, 0.3, 0]}>
          <torusGeometry args={[2.55, 0.012, 16, 120]} />
          <meshBasicMaterial color="#22D3EE" transparent opacity={0.45} />
        </mesh>
        <mesh ref={innerRing} rotation={[-Math.PI / 3, -0.4, 0]}>
          <torusGeometry args={[2.25, 0.01, 16, 120]} />
          <meshBasicMaterial color="#EC4899" transparent opacity={0.35} />
        </mesh>

        {!reduced && <Sparkles count={45} scale={5.2} size={1.8} speed={0.4} color="#A78BFA" opacity={0.5} />}
      </group>
    </Float>
  )
}

export default function Hero3D() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6.2], fov: 42 }}
      frameloop={reduced ? 'demand' : 'always'}
      gl={{ alpha: true, antialias: true }}
      aria-hidden
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 4, 4]} intensity={2.2} color="#22D3EE" />
      <pointLight position={[-4, -3, 3]} intensity={2} color="#EC4899" />
      <NeuralCore />
    </Canvas>
  )
}
