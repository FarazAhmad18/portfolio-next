"use client";
import { motion, type Variants } from "framer-motion";
import { PROFILE } from "@/lib/content";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const rise: Variants = {
  hidden: { y: 26, opacity: 0 },
  show: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.9, ease: EASE, delay: 0.45 + i * 0.08 },
  }),
};

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col px-5 pb-7 pt-24 sm:px-8 lg:px-16"
    >
      {/* bottom scrim keeps the headline legible over the lower edge of the globe */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-[#06070a] via-[#06070a]/80 to-transparent" />

      {/* upper zone = the globe breathes here (canvas is behind) */}
      <div className="flex-1" />

      {/* content block — everything is IN FLOW (no absolute labels colliding) */}
      <div className="relative">
        <motion.div
          custom={0}
          variants={rise}
          initial="hidden"
          animate="show"
          className="mb-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2"
        >
          <span className="label">Full-Stack AI Engineer · RAG · Multi-Agent · Voice</span>
          <span className="label hidden items-center gap-2 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-acc shadow-[0_0_8px_var(--color-acc)]" />
            {PROFILE.available}
          </span>
        </motion.div>

        <h1 className="font-display font-medium leading-[0.85] tracking-[-0.02em] text-[clamp(3.2rem,12vw,7.5rem)]">
          <motion.span custom={1} variants={rise} initial="hidden" animate="show" className="block">
            Faraz
          </motion.span>
          <motion.span
            custom={2}
            variants={rise}
            initial="hidden"
            animate="show"
            className="block italic text-acc"
          >
            Ahmad
          </motion.span>
        </h1>

        <motion.p
          custom={3}
          variants={rise}
          initial="hidden"
          animate="show"
          className="mt-6 max-w-xl text-[clamp(1rem,1.3vw,1.18rem)] text-ink-2"
        >
          {PROFILE.tagline}
        </motion.p>

        <motion.div
          custom={4}
          variants={rise}
          initial="hidden"
          animate="show"
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <a
            href="#work"
            className="rounded-full bg-acc px-7 py-3.5 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-[#04130f] transition-transform hover:-translate-y-0.5"
          >
            Selected work
          </a>
          <a
            href="#contact"
            className="rounded-full border border-line-2 px-7 py-3.5 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-ink-2 transition-colors hover:border-acc hover:text-ink"
          >
            Get in touch
          </a>
        </motion.div>
      </div>

      {/* bottom rail — coords + scroll cue, in flow (no overlap) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 1 }}
        className="relative mt-10 flex items-center justify-between"
      >
        <span className="label">{PROFILE.coords} · {PROFILE.location}</span>
        <span className="label flex items-center gap-2">
          Scroll <span className="text-acc">↓</span>
        </span>
      </motion.div>
    </section>
  );
}
