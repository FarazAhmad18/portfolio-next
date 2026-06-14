"use client";
import { Grid } from "@react-three/drei";

/**
 * The deep "room": an infinite perspective grid as floor + ceiling, receding to a
 * vanishing point and dissolving into fog. The camera sits inside it → wide + deep,
 * the operator-console backdrop. Quiet by design — the glowing globe is the subject.
 */
export function Room() {
  const common = {
    args: [60, 60] as [number, number],
    cellSize: 0.7,
    cellThickness: 0.5,
    cellColor: "#16201d",
    sectionSize: 3.5,
    sectionThickness: 1,
    sectionColor: "#1f6b5c",
    fadeDistance: 22,
    fadeStrength: 1.5,
    infiniteGrid: true as const,
  };
  return (
    <group>
      <Grid position={[0, -3.1, 0]} {...common} />
      <Grid position={[0, 3.1, 0]} rotation={[Math.PI, 0, 0]} {...common} />
    </group>
  );
}
