"use client";
import dynamic from "next/dynamic";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Loader } from "@/components/Loader";
import { About, Ethos, Work, Experience, Arsenal, Contact } from "@/components/Sections";

// 3D mounts client-only (no SSR for WebGL).
const Scene = dynamic(
  () => import("@/components/scene/Scene").then((m) => ({ default: m.Scene })),
  { ssr: false }
);

export default function Home() {
  return (
    <>
      <Loader />
      <Scene />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <About />
        <Ethos />
        <Work />
        <Experience />
        <Arsenal />
        <Contact />
      </main>
    </>
  );
}
