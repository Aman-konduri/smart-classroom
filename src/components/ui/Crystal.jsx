import { useRef, useEffect, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei/core/Sparkles.js";
import { useTexture } from "@react-three/drei/core/Texture.js";
import {
  BufferGeometry,
  Float32BufferAttribute,
  SRGBColorSpace,
  MathUtils,
} from "three";
import { asset } from "../../utils/formatters";
// Front-projected ice detail on two pyramids joined at their equator.
// Project vertices from the texture's 2:3 aspect into orthographic world space.
function bipyramid() {
  const points = [
    [0, 0.97, 0],
    [0.396, 0.02, 0],
    [0, -0.96, 0],
    [-0.396, 0.02, 0],
    [0, -0.01, 0.34],
    [0, -0.01, -0.34],
  ];
  const positions = [],
    uv = [];
  for (const apex of [4, 5])
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      for (const index of apex === 4 ? [j, i, apex] : [i, j, apex]) {
        const [x, y, z] = points[index];
        positions.push(x, y, z);
        uv.push(0.5 + x * 0.75, 0.5 + y * 0.5);
      }
    }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  geometry.computeVertexNormals();
  return geometry;
}
function Shard({ onReady }) {
  const ref = useRef();
  const target = useRef({ x: 0, y: 0 });
  const texture = useTexture(asset("ice.webp"));
  texture.colorSpace = SRGBColorSpace;
  const geometry = useMemo(bipyramid, []);
  const { width, height } = useThree((s) => s.viewport);
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    const tick = setInterval(() => {
      if (!document.hidden) invalidate();
    }, 1000 / 30);
    return () => clearInterval(tick);
  }, [invalidate]);
  useEffect(() => {
    onReady();
    function aim(e) {
      target.current = {
        x: e.clientX / innerWidth - 0.5,
        y: e.clientY / innerHeight - 0.5,
      };
    }
    window.addEventListener("pointermove", aim);
    return () => window.removeEventListener("pointermove", aim);
  }, []);
  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime,
      mesh = ref.current;
    mesh.rotation.y = MathUtils.damp(
      mesh.rotation.y,
      Math.sin(t * 0.42) * 0.16 + target.current.x * 0.42,
      4,
      delta,
    );
    mesh.rotation.x = MathUtils.damp(
      mesh.rotation.x,
      target.current.y * 0.2,
      4,
      delta,
    );
    mesh.position.y = height * 0.015 * Math.sin(t * 1.2);
  });
  return (
    <>
      <group ref={ref} scale={height * 0.48}>
        <mesh geometry={geometry}>
          <meshStandardMaterial
            map={texture}
            roughness={0.4}
            transparent
            opacity={0.94}
          />
        </mesh>
        <mesh geometry={geometry}>
          <meshBasicMaterial
            wireframe
            color="#adf0ff"
            transparent
            opacity={0.18}
          />
        </mesh>
      </group>
      <ambientLight intensity={2.6} />
      <directionalLight position={[3, 3, 5]} color="#c1f1ff" intensity={1.5} />
      <Sparkles
        count={65}
        size={1.9}
        scale={[width, height, 1]}
        color="#bdeaff"
        speed={0.22}
        opacity={0.75}
      />
    </>
  );
}
export default function Crystal({ onReady }) {
  return (
    <Canvas
      frameloop="demand"
      orthographic
      camera={{ position: [0, 0, 5], zoom: 100 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      dpr={[1, 1.5]}
    >
      <Shard onReady={onReady} />
    </Canvas>
  );
}
