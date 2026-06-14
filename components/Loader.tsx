"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Dark-cyber boot loader. A glowing mint progress line fills while the name resolves,
 * then the panel lifts away — the globe is already scaling up underneath it.
 */
export function Loader() {
  const [p, setP] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const e = Math.min((now - t0) / 1300, 1);
      // easeInOut for a deliberate, premium fill (not linear)
      setP(e < 0.5 ? 2 * e * e : 1 - Math.pow(-2 * e + 2, 2) / 2);
      if (e < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 380);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ y: "-101%" }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#06070a]"
        >
          <div className="w-[min(440px,82vw)]">
            <div className="label mb-4 flex items-center justify-between">
              <span className="text-acc">Initializing system</span>
              <span className="tabular-nums">{Math.round(p * 100)}%</span>
            </div>
            <div className="h-px w-full overflow-hidden bg-line">
              <div
                className="h-full bg-acc shadow-[0_0_12px_var(--color-acc)]"
                style={{ width: `${p * 100}%` }}
              />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: p > 0.35 ? 1 : 0, y: p > 0.35 ? 0 : 8 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 font-display text-4xl font-medium tracking-tight"
            >
              Faraz <span className="italic text-acc">Ahmad</span>
            </motion.div>
            <div className="label mt-2">// Full-Stack AI Engineer</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
