"use client";
import { motion, type Variants } from "framer-motion";
import { PROFILE } from "@/lib/content";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const rise: Variants = {
  hidden: { y: 28, opacity: 0 },
  show: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.9, ease: EASE, delay: 0.3 + i * 0.09 },
  }),
};

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-end px-5 pb-[12vh] pt-20 sm:px-8 lg:px-16"
    >
      {/* bottom scrim — keeps the headline legible over the lower edge of the globe
          while leaving the ball-zone (upper) clear. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#06070a] via-[#06070a]/85 to-transparent" />

      {/* operator-console corner labels — frame the canvas like an instrument */}
      <div className="pointer-events-none absolute inset-x-5 top-20 flex justify-between sm:inset-x-8 lg:inset-x-16">
        <span className="label">{PROFILE.coords} · {PROFILE.location}</span>
        <span className="label flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-acc shadow-[0_0_8px_var(--color-acc)]" />
          {PROFILE.available}
        </span>
      </div>

      {/* the headline sits BELOW the glowing globe (never behind a faint one) */}
      <div className="relative max-w-4xl">
        <motion.p
          custom={0}
          variants={rise}
          initial="hidden"
          animate="show"
          className="label mb-5"
        >
          Full-Stack AI Engineer · RAG · Multi-Agent · Voice
        </motion.p>

        <h1 className="font-display font-medium leading-[0.86] tracking-[-0.02em] text-[clamp(3.4rem,15vw,9rem)]">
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
          className="mt-7 max-w-xl text-[clamp(1rem,1.3vw,1.18rem)] text-ink-2"
        >
          {PROFILE.tagline}
        </motion.p>

        <motion.div
          custom={4}
          variants={rise}
          initial="hidden"
          animate="show"
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <a
            href="#work"
            className="group relative overflow-hidden rounded-full bg-acc px-7 py-3.5 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-[#04130f] transition-transform hover:-translate-y-0.5"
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

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="label absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 sm:flex"
      >
        <span className="h-8 w-px bg-gradient-to-b from-acc to-transparent" />
        Scroll
      </motion.div>
    </section>
  );
}
