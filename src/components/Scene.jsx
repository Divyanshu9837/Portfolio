import { useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Float, Html, Lightformer, RoundedBox, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

const CODE = [
  '@RestController', 'class UserApi {', '  @GetMapping("/api/users")', '  List<User> all() {',
  '    return repo.findAll();', '  }', '}', 'const app = express();', 'app.use(cors());',
  'app.listen(5000);', 'db.users.find({ active: true })', 'for (int i = 1; i < n; i++) {',
  '  dp[i] = Math.max(dp[i-1], x);', '}',
]
const COLORS = ['#38bdf8', '#c084fc', '#a3e635', '#e2e8f0']

function Laptop() {
  const tex = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = 512; c.height = 320
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    return t
  }, [])
  const last = useRef(-1)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (t - last.current < 0.15) return
    last.current = t
    const g = tex.image.getContext('2d')
    g.fillStyle = '#070a1c'; g.fillRect(0, 0, 512, 320)
    g.fillStyle = '#1e293b'; g.fillRect(0, 0, 512, 24)
    ;['#ef4444', '#eab308', '#22c55e'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(14 + i * 18, 12, 5, 0, 7); g.fill() })
    g.font = '16px monospace'
    const off = Math.floor(t * 2.5)
    for (let i = 0; i < 12; i++) {
      g.fillStyle = COLORS[(i + off) % 4]
      g.fillText(CODE[(i + off) % CODE.length], 16, 54 + i * 21)
    }
    tex.needsUpdate = true
  })
  return (
    <group>
      <RoundedBox args={[3.2, 0.1, 2.2]} radius={0.04} position={[0, 0, 0]}>
        <meshStandardMaterial color="#12163a" metalness={0.85} roughness={0.3} />
      </RoundedBox>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.056, 0.1]}>
        <planeGeometry args={[2.8, 1.2]} />
        <meshStandardMaterial color="#080b20" roughness={0.6} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.058, 0.95]}>
        <planeGeometry args={[0.9, 0.4]} />
        <meshStandardMaterial color="#1b2050" metalness={0.5} roughness={0.4} />
      </mesh>
      <group position={[0, 0.05, -1.05]} rotation-x={-0.22}>
        <RoundedBox args={[3.2, 2.1, 0.08]} radius={0.04} position={[0, 1.05, 0]}>
          <meshStandardMaterial color="#12163a" metalness={0.85} roughness={0.3} />
        </RoundedBox>
        <mesh position={[0, 1.05, 0.045]}>
          <planeGeometry args={[2.95, 1.85]} />
          <meshBasicMaterial map={tex} toneMapped={false} />
        </mesh>
        <pointLight position={[0, 1, 1.2]} color="#8b5cf6" intensity={6} distance={6} />
      </group>
    </group>
  )
}

function Orb({ position, label, children }) {
  const ref = useRef()
  const [hover, setHover] = useState(false)
  useFrame((_, d) => {
    const s = THREE.MathUtils.lerp(ref.current.scale.x, hover ? 1.3 : 1, Math.min(1, d * 8))
    ref.current.scale.setScalar(s)
    ref.current.rotation.y += d * (hover ? 2.5 : 0.5)
  })
  return (
    <Float speed={2} rotationIntensity={0.25} floatIntensity={1.2} position={position}>
      <group ref={ref} onPointerOver={(e) => { e.stopPropagation(); setHover(true) }} onPointerOut={() => setHover(false)}>
        {children}
      </group>
      <Html center position={[0, -0.85, 0]} distanceFactor={9} style={{ pointerEvents: 'none' }}>
        <span className="glass whitespace-nowrap rounded-full px-3 py-1 text-xs text-slate-200">{label}</span>
      </Html>
    </Float>
  )
}

const Mat = ({ color, ...p }) => <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} metalness={0.5} roughness={0.25} {...p} />

function Objects() {
  return (
    <>
      <Orb position={[-2.6, 2.4, 0.5]} label="Java">
        <mesh><cylinderGeometry args={[0.38, 0.3, 0.55, 28]} /><Mat color="#f97316" /></mesh>
        <mesh position={[0.4, 0, 0]} rotation-x={Math.PI / 2}><torusGeometry args={[0.18, 0.05, 12, 24]} /><Mat color="#fb923c" /></mesh>
      </Orb>
      <Orb position={[2.9, 2.5, 0.2]} label="React">
        <mesh><sphereGeometry args={[0.13, 16, 16]} /><Mat color="#38bdf8" /></mesh>
        {[0, 1, 2].map((i) => (
          <mesh key={i} rotation={[Math.PI / 2.4, 0, (i * Math.PI) / 3]} scale={[1, 0.55, 1]}>
            <torusGeometry args={[0.55, 0.025, 8, 48]} /><Mat color="#38bdf8" />
          </mesh>
        ))}
      </Orb>
      <Orb position={[-3, 0.3, 1]} label="MongoDB">
        <mesh scale={[0.7, 1.2, 0.7]}><coneGeometry args={[0.5, 1, 6]} /><Mat color="#22c55e" /></mesh>
      </Orb>
      <Orb position={[3, 0.2, 1.2]} label="DSA">
        <mesh><icosahedronGeometry args={[0.5, 0]} /><Mat color="#8b5cf6" wireframe /></mesh>
        <mesh><icosahedronGeometry args={[0.28, 0]} /><Mat color="#c084fc" /></mesh>
      </Orb>
    </>
  )
}

function Rig({ children }) {
  const g = useRef()
  const size = useThree((s) => s.size)
  const wide = size.width > 900
  useFrame(({ camera, pointer }, d) => {
    const sy = Math.min(window.scrollY / window.innerHeight, 1)
    const k = 1 - Math.exp(-d * 3)
    camera.position.x += (pointer.x * 0.8 - camera.position.x) * k
    camera.position.y += (1.2 + pointer.y * 0.5 - sy * 1.5 - camera.position.y) * k
    camera.position.z += (9 + sy * 4 - camera.position.z) * k
    camera.lookAt(0, 0.3, 0)
    g.current.rotation.y += (pointer.x * 0.35 - g.current.rotation.y) * k
  })
  return <group ref={g} position={wide ? [2.4, -0.8, 0] : [0, -1.6, 0]} scale={wide ? 1 : 0.62}>{children}</group>
}

export default function Scene({ active = true }) {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 1.2, 9], fov: 45 }} frameloop={active ? 'always' : 'never'} gl={{ antialias: true, powerPreference: 'high-performance' }}>
      <color attach="background" args={['#05060f']} />
      <fog attach="fog" args={['#05060f', 11, 26]} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 6, 4]} intensity={1.4} />
      <pointLight position={[-4, 2, 2]} color="#8b5cf6" intensity={35} />
      <pointLight position={[4, 1, 3]} color="#38bdf8" intensity={25} />
      <Environment resolution={64} frames={1}>
        <Lightformer form="rect" intensity={2} position={[0, 5, -3]} scale={[10, 4, 1]} color="#8b5cf6" />
        <Lightformer form="rect" intensity={2} position={[-5, 1, 3]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} color="#38bdf8" />
      </Environment>
      <Rig>
        <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.4}><Laptop /></Float>
        <Objects />
        <mesh rotation-x={-Math.PI / 2} position={[0, -0.12, 0]}>
          <circleGeometry args={[4.2, 64]} />
          <meshStandardMaterial color="#0b1030" metalness={0.9} roughness={0.3} />
        </mesh>
        <ContactShadows position={[0, -0.1, 0]} opacity={0.7} scale={12} blur={2.5} far={4} />
      </Rig>
      <Sparkles count={70} scale={[14, 8, 8]} size={2} speed={0.3} color="#a78bfa" />
    </Canvas>
  )
}
