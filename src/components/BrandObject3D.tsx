// BrandObject3D — the floating brand mark in true 3D (React Three Fiber):
// an extruded "H" with a rounded bevel, lit like a studio product, slowly
// turning, tilting toward the pointer and draggable to spin. Cheap at
// rest: the render loop runs only while something is still moving
// (frameloop="demand" + invalidate on interaction), the canvas is small
// and its DPR capped. The lite tier and WebGL-less devices get the CSS
// twin (BrandObjectCss) instead — same silhouette, same placement.

import { Suspense, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "../theme/ThemeProvider";

const EASE_LERP = 0.08;

function accentHex(accent: string): string {
  // Matches accents.css --accent per theme; a flat hex for the material.
  const dark: Record<string, string> = { amber: "#f0a848", teal: "#52bdb0", steel: "#95aac0" };
  const light: Record<string, string> = { amber: "#e2851f", teal: "#12a08f", steel: "#5f7fa0" };
  const theme = document.documentElement.dataset.theme === "light" ? light : dark;
  return theme[accent] ?? dark.amber;
}

/** The "H" of حامی, extruded: two stems and a bar, with a rounded bevel. */
function MarkGeometry() {
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    const s = 1; // half-size
    const stem = 0.34;
    // Right stem (x from +0.1 to +s)
    shape.moveTo(-s, -s);
    shape.lineTo(-s + stem, -s);
    shape.lineTo(-s + stem, -stem / 2);
    shape.lineTo(s - stem, -stem / 2);
    shape.lineTo(s - stem, -s);
    shape.lineTo(s, -s);
    shape.lineTo(s, s);
    shape.lineTo(s - stem, s);
    shape.lineTo(s - stem, stem / 2);
    shape.lineTo(-s + stem, stem / 2);
    shape.lineTo(-s + stem, s);
    shape.lineTo(-s, s);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.42,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.055,
      bevelSegments: 4,
      curveSegments: 12,
    });
    geo.center();
    return geo;
  }, []);
  return <primitive object={geometry} attach="geometry" />;
}

function Mark({ settings, resolvedTheme }: { settings: { accent: string }; resolvedTheme: string }) {
  const group = useRef<THREE.Group>(null);
  const spin = useRef(0);
  const dragging = useRef(false);
  const pointer = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const { invalidate } = useThree();
  const color = useMemo(() => accentHex(settings.accent), [settings.accent, resolvedTheme]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    spin.current += delta * (dragging.current ? 0 : 0.25); // idle turn
    target.current.x += (pointer.current.x - target.current.x) * EASE_LERP;
    target.current.y += (pointer.current.y - target.current.y) * EASE_LERP;
    g.rotation.y = spin.current + target.current.x * 0.55;
    g.rotation.x = target.current.y * 0.4;
    g.position.y = Math.sin(state.clock.elapsedTime * 0.9) * 0.07;
    invalidate(); // one frame per change; the loop sleeps when settled
  });

  return (
    <group
      ref={group}
      onPointerDown={(e) => {
        dragging.current = true;
        (e.target as Element).setPointerCapture?.(e.pointerId);
      }}
      onPointerUp={() => {
        dragging.current = false;
      }}
      onPointerMove={(e) => {
        pointer.current = { x: (e.pointer.x || 0) * 1.4, y: (e.pointer.y || 0) * 1.1 };
        invalidate();
      }}
    >
      <mesh castShadow>
        <MarkGeometry />
        <meshPhysicalMaterial
          color={color}
          roughness={0.22}
          metalness={0.15}
          clearcoat={0.9}
          clearcoatRoughness={0.25}
          reflectivity={0.6}
        />
      </mesh>
    </group>
  );
}

export function BrandObject3D({ className }: { className?: string }) {
  const { settings, resolvedTheme } = useTheme();
  const [failed, setFailed] = useState(false);
  if (failed) return null; // the CSS twin renders instead (see BrandObject wrapper)

  return (
    <div className={className}>
      <Canvas
        frameloop="demand"
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 3.6], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
        }}
        onError={() => setFailed(true)}
        style={{ width: "100%", height: "100%" }}
        aria-hidden="true"
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[3, 4, 5]} intensity={1.6} />
        <directionalLight position={[-4, -2, -3]} intensity={0.5} color={resolvedTheme === "light" ? "#fff" : "#8a93a8"} />
        <Suspense fallback={null}>
          <Mark settings={settings} resolvedTheme={resolvedTheme} />
        </Suspense>
      </Canvas>
    </div>
  );
}
