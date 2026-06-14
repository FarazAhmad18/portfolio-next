"use client";
import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { useEffect, useState } from "react";
import { Globe } from "./Globe";
import { Room } from "./Room";
import { useScrollDriver } from "@/lib/scroll";

/**
 * Fixed full-screen 3D backdrop. Content scrolls OVER it (native scroll); the globe
 * reacts to scroll via the shared `scroll` bridge. Bloom is what sells the premium
 * cyber glow — bright additive wireframe on near-black.
 */
export function Scene() {
  const [mobile, setMobile] = useState(false);
  // headless verification only: ?nofx skips bloom (SwiftShader can't render it in time)
  const [fx, setFx] = useState(true);
  useScrollDriver();

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.search.includes("nofx")) setFx(false);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const on = () => setMobile(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        dpr={[1, 1.8]}
        camera={{ position: [0, 0, 5], fov: 45, near: 0.1, far: 100 }}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        onCreated={({ gl }) => gl.setClearColor("#06070a", 1)}
      >
        <fog attach="fog" args={["#06070a", 7, 17]} />
        <Room />
        <Globe mobile={mobile} />
        {fx && (
          <EffectComposer>
            <Bloom
              intensity={1.15}
              luminanceThreshold={0.12}
              luminanceSmoothing={0.7}
              mipmapBlur
              radius={0.7}
            />
            <Vignette offset={0.22} darkness={0.82} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
