"use client";
import { motion } from "framer-motion";
import {
  PROFILE, STATS, PROJECTS, EXPERIENCE, ABOUT_META,
  SKILLS, SKILL_LEGEND, SKILL_COLORS,
} from "@/lib/content";

/* ---- shared primitives ------------------------------------------------ */
const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];

function Reveal({
  children, className, delay = 0, y = 24,
}: { children: React.ReactNode; className?: string; delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      // amount-based + small threshold → reliably fires on mobile native scroll
      // (negative rootMargin was leaving sections stuck invisible = "missing")
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.8, ease, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Label({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <div className="label mb-8 flex items-center gap-3">
      <span className="h-px w-8 bg-acc" />
      <span className="text-acc">{n}</span>
      <span>{children}</span>
    </div>
  );
}

const Wrap = "mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-16";

/* ---- ABOUT + STATS ---------------------------------------------------- */
export function About() {
  return (
    <section id="about" className={`${Wrap} py-20 sm:py-28`}>
      <Label n="01">The work behind the work</Label>
      <Reveal>
        <p className="max-w-3xl font-display text-[clamp(1.7rem,4vw,3rem)] font-medium leading-[1.28] tracking-[-0.01em]">
          A systems thinker who asks the right architectural questions. I&apos;ve built a{" "}
          <em className="italic text-acc">12-agent legal workspace</em>, RAG over case PDFs at{" "}
          <em className="italic text-acc">zero embedding cost</em>, and reviewed production LLM
          output daily — <em className="italic text-acc">hallucinations don&apos;t get past me.</em>
        </p>
      </Reveal>

      <div className="mt-16 grid gap-10 sm:grid-cols-3">
        {ABOUT_META.map((m, i) => (
          <Reveal key={m.k} delay={i * 0.06} className="border-t border-line pt-4">
            <p className="label mb-2 text-acc">{m.k}</p>
            <p className="text-sm text-ink-2">{m.v}</p>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 grid grid-cols-2 overflow-hidden rounded-xl border border-line md:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 0.05}
            className="border-line p-6 [&:not(:last-child)]:border-r [&:nth-child(-n+2)]:border-b md:[&:nth-child(-n+2)]:border-b-0"
          >
            <div className="font-display text-[clamp(2.2rem,5vw,3.6rem)] leading-none tracking-[-0.02em] text-acc">
              {s.value}
            </div>
            <div className="label mt-3">{s.label}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---- ETHOS band ------------------------------------------------------- */
export function Ethos() {
  return (
    <section className="relative my-10 overflow-hidden border-y border-line bg-panel/40 py-24 sm:py-32">
      <div className={Wrap}>
        <p className="label mb-6 text-acc">Ethos / 00</p>
        <Reveal>
          <p className="max-w-4xl font-display text-[clamp(1.9rem,5vw,4rem)] font-medium leading-[1.12] tracking-[-0.015em]">
            I don&apos;t ship demos — I ship{" "}
            <em className="italic text-acc">systems that survive production:</em> observable, typed,
            and judged only by whether they actually work.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---- WORK ------------------------------------------------------------- */
export function Work() {
  return (
    <section id="work" className={`${Wrap} py-20 sm:py-28`}>
      <Label n="02">Selected work</Label>
      <div className="flex flex-col gap-5">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.no} delay={i * 0.04}>
            <a
              href={p.href}
              target="_blank"
              rel="noopener"
              className="group relative block overflow-hidden rounded-2xl border border-line bg-panel/50 p-7 transition-colors duration-300 hover:border-acc/40 sm:p-10"
            >
              {/* hover glow */}
              <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-acc/0 blur-3xl transition-all duration-500 group-hover:bg-acc/10" />
              <div className="relative">
                <div className="mb-1 flex items-center justify-between">
                  <span className="label text-acc">PROJECT_{p.no}</span>
                  <span className="font-display text-3xl text-line-2 sm:text-5xl">{p.no}</span>
                </div>
                <h3 className="font-display text-[clamp(2rem,5vw,3.4rem)] font-medium leading-none tracking-[-0.01em]">
                  {p.name}
                  <em className="italic text-acc">{p.accent}</em>
                </h3>
                <p className="label mt-3">{p.what}</p>
                <p className="mt-5 max-w-3xl text-sm leading-relaxed text-ink-2">{p.desc}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-line px-2.5 py-1 font-mono text-[0.62rem] tracking-wide text-ink-2"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <p className="label mt-7 inline-flex items-center gap-2 text-acc">
                  {p.url}
                  <span className="transition-transform duration-300 group-hover:translate-x-1">↗</span>
                </p>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---- EXPERIENCE ------------------------------------------------------- */
export function Experience() {
  return (
    <section id="experience" className={`${Wrap} py-20 sm:py-28`}>
      <Label n="03">Trajectory</Label>
      <div className="flex flex-col">
        {EXPERIENCE.map((r, i) => (
          <Reveal key={r.title} delay={i * 0.05}>
            <div className="grid gap-4 border-t border-line py-8 md:grid-cols-[200px_1fr] md:gap-10">
              <div className="label flex items-start gap-2 pt-1">
                {r.when}
                {r.active && (
                  <span className="inline-flex items-center gap-1 text-acc">
                    <span className="h-1.5 w-1.5 rounded-full bg-acc shadow-[0_0_8px_var(--color-acc)]" />
                    Active
                  </span>
                )}
              </div>
              <div>
                <h3 className="font-display text-[clamp(1.5rem,3vw,2.3rem)] font-medium leading-tight">
                  {r.title}
                </h3>
                <p className="label mt-1.5">{r.org}</p>
                <ul className="mt-4 flex max-w-3xl flex-col gap-2.5">
                  {r.points.map((pt) => (
                    <li key={pt} className="relative pl-5 text-sm text-ink-2">
                      <span className="absolute left-0 text-acc">—</span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---- ARSENAL ---------------------------------------------------------- */
export function Arsenal() {
  return (
    <section id="arsenal" className={`${Wrap} py-28 text-center sm:py-36`}>
      <Label n="04">Capabilities</Label>
      <Reveal className="flex flex-col items-center">
        <h2 className="font-display text-[clamp(2.4rem,6vw,4.4rem)] font-medium leading-none tracking-[-0.02em]">
          The Arsenal
        </h2>
        <p className="mt-4 font-display text-[clamp(1rem,1.8vw,1.4rem)] italic text-dim">
          Tools are just tools — what matters is how you use them.
        </p>
      </Reveal>

      <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2">
        {SKILL_LEGEND.map((l) => (
          <span key={l.key} className="label inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ background: SKILL_COLORS[l.key] }} />
            {l.label}
          </span>
        ))}
      </div>

      <div className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-2.5">
        {SKILLS.map((s, i) => (
          <motion.span
            key={s.name}
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.4, delay: Math.min(i * 0.015, 0.5), ease }}
            className="inline-flex items-center gap-2 rounded-lg border border-line bg-panel/40 px-4 py-2.5 font-mono text-[0.72rem] text-ink transition-colors hover:border-line-2"
          >
            <span className="h-2 w-2 rounded-full" style={{ background: SKILL_COLORS[s.cat] }} />
            {s.name}
          </motion.span>
        ))}
      </div>
    </section>
  );
}

/* ---- CONTACT ---------------------------------------------------------- */
export function Contact() {
  const year = 2026;
  return (
    <footer id="contact" className={`${Wrap} border-t border-line py-20 sm:py-28`}>
      <Label n="05">Uplink</Label>
      <Reveal>
        <h2 className="font-display text-[clamp(2.8rem,11vw,8rem)] font-medium leading-[0.92] tracking-[-0.02em]">
          Let&apos;s build
          <br />
          something <em className="italic text-acc">alive.</em>
        </h2>
      </Reveal>

      <a
        href={`mailto:${PROFILE.email}`}
        className="mt-10 inline-flex items-center gap-3 border-b border-line-2 pb-1 font-mono text-[clamp(0.95rem,2.4vw,1.4rem)] text-ink transition-colors hover:border-acc hover:text-acc"
      >
        {PROFILE.email} <span>→</span>
      </a>

      <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
        <a href={PROFILE.github} target="_blank" rel="noopener" className="label hover:text-acc">
          GitHub ↗
        </a>
        <a href={PROFILE.linkedin} target="_blank" rel="noopener" className="label hover:text-acc">
          LinkedIn ↗
        </a>
        <span className="label">{PROFILE.phone}</span>
      </div>

      <div className="mt-16 flex flex-wrap justify-between gap-3 border-t border-line pt-6">
        <span className="label">© {year} {PROFILE.name} — designed &amp; built from scratch</span>
        <span className="label">{PROFILE.location} · Native scroll · r3f</span>
      </div>
    </footer>
  );
}
