"use client";
import { useEffect } from "react";

/**
 * Native-scroll bridge. The page scrolls natively (buttery iOS momentum, no Lenis).
 * A passive scroll listener writes progress into this shared mutable object, which the
 * r3f scene reads inside useFrame — so the 3D reacts to scroll WITHOUT React re-renders
 * and without hijacking the scroll. `smooth` is eased by the scene itself.
 */
export const scroll = {
  progress: 0, // 0..1 over the whole document
  smooth: 0, // eased copy the globe follows (lerped in useFrame)
  hero: 0, // 0..1 over the FIRST viewport (viewport-relative, robust to page height)
};

export function useScrollDriver() {
  useEffect(() => {
    const read = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scroll.progress = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      scroll.hero = Math.min(window.scrollY / window.innerHeight, 1);
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, []);
}
