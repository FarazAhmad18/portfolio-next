"use client";
import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { scroll } from "@/lib/scroll";

/**
 * The hero: a bright wireframe icosphere. Kept as a reliable meshBasicMaterial wireframe
 * (bloom in Scene turns it into a glowing web on a real GPU). Scroll-reactive: spins,
 * descends, and fades to a quiet presence past the hero so body copy owns the page.
 */
export function Globe({ mobile }: { mobile: boolean }) {
  const group = useRef<THREE.Group>(null!);
  const mat = useRef<THREE.MeshBasicMaterial>(null!);
  const ptMat = useRef<THREE.PointsMaterial>(null!);
  const { viewport } = useThree();

  const geom = useMemo(
    () => new THREE.IcosahedronGeometry(1, mobile ? 4 : 5),
    [mobile]
  );

  useFrame((state, dt) => {
    // ease native scroll → the globe follows smoothly and freezes when you stop
    scroll.smooth += (scroll.progress - scroll.smooth) * Math.min(1, dt * 5);
    const t = state.clock.elapsedTime;
    const g = group.current;

    // ENTRANCE: scales + spins up under the loader (easeOutCubic over ~1.4s)
    const intro = 1 - Math.pow(1 - Math.min(t / 1.4, 1), 3);

    g.rotation.y = t * 0.1 + scroll.smooth * Math.PI * 1.4;
    g.rotation.x = 0.18 + Math.sin(t * 0.18) * 0.05;

    // SIZE: smaller than before (it was overpowering). Full-bleed-ish on phones,
    // contained on desktop. Multiplied by the entrance ease.
    const base = mobile ? viewport.width * 0.46 : Math.min(viewport.width * 0.32, 1.55);
    g.scale.setScalar((base || 1) * (0.55 + 0.45 * intro));

    // POSITION: parked in the upper hero, descends AND zig-zags L↔R as you scroll
    const cy = (mobile ? 0.26 : 0.34) * viewport.height;
    g.position.y = cy - scroll.smooth * viewport.height * 1.15;
    const zig = Math.sin(scroll.smooth * Math.PI * 3) * (mobile ? 0.45 : 1.4);
    g.position.x = (mobile ? 0 : viewport.width * 0.03) + zig;

    const op = THREE.MathUtils.lerp(0.9, 0.22, Math.min(scroll.hero, 1)) * intro;
    if (mat.current) mat.current.opacity = op;
    if (ptMat.current) ptMat.current.opacity = op * 1.1;
  });

  return (
    <group ref={group}>
      <mesh geometry={geom}>
        <meshBasicMaterial
          ref={mat}
          color="#4fe3c1"
          wireframe
          transparent
          opacity={0.85}
          depthWrite={false}
        />
      </mesh>
      <points geometry={geom}>
        <pointsMaterial
          ref={ptMat}
          color="#bdf6ea"
          size={0.018}
          sizeAttenuation
          transparent
          opacity={0.9}
          depthWrite={false}
        />
      </points>
    </group>
  );
}
