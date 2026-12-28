import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COMPANY } from '../data/catalogData';

const EASE_CURTAIN = [0.76, 0, 0.24, 1];

export default function IntroOverlay({ isVisible, onFinish }) {
  const [year, setYear] = useState(1956);
  const [phase, setPhase] = useState('playing'); // 'playing' | 'opening'

  useEffect(() => {
    if (!isVisible) return;

    setPhase('playing');
    setYear(1956);

    let rafId;
    let startTime;
    const countDuration = 1400;

    const tick = (now) => {
      if (!startTime) startTime = now;
      const t = Math.min((now - startTime) / countDuration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setYear(Math.round(1956 + eased * (2026 - 1956)));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);

    const openDelay = 2200;
    const doneDelay = openDelay + 840;

    const tOpen = setTimeout(() => setPhase('opening'), openDelay);
    const tDone = setTimeout(() => onFinish(), doneDelay);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(tOpen);
      clearTimeout(tDone);
    };
  }, [isVisible, onFinish]);

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[100] pointer-events-auto overflow-hidden select-none">
          {/* Skip button */}
          {phase === 'playing' && (
            <button
              type="button"
              onClick={onFinish}
              className="fixed top-5 right-6 z-[120] text-[11px] font-semibold uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full border border-white/30 text-white/85 hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
            >
              Saltar
            </button>
          )}

          {/* Left & Right Industrial Doors */}
          <motion.div
            initial={{ x: '0%' }}
            animate={{ x: phase === 'opening' ? '-100%' : '0%' }}
            transition={{ duration: 0.84, ease: EASE_CURTAIN }}
            className="absolute top-0 bottom-0 left-0 w-1/2 bg-[#0B5B63] border-r border-white/15"
          />
          <motion.div
            initial={{ x: '0%' }}
            animate={{ x: phase === 'opening' ? '100%' : '0%' }}
            transition={{ duration: 0.84, ease: EASE_CURTAIN }}
            className="absolute top-0 bottom-0 right-0 w-1/2 bg-[#094C54] border-l border-white/10"
          />

          {/* Horizontal Laser Measurement Sweep — fades out cleanly BEFORE doors open */}
          {phase === 'playing' && (
            <>
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: [0, 0.95, 0.55, 0] }}
                transition={{
                  duration: 0.95,
                  delay: 1.0,
                  times: [0, 0.25, 0.78, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: 'left center' }}
                className="absolute top-1/2 -translate-y-1/2 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#8EC0E4] to-transparent z-10 pointer-events-none"
              />
              <motion.div
                initial={{ left: '0%', opacity: 0 }}
                animate={{ left: '100%', opacity: [0, 1, 1, 0] }}
                transition={{
                  duration: 0.88,
                  delay: 1.0,
                  times: [0, 0.12, 0.85, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_16px_4px_rgba(142,192,228,0.85)] z-20 pointer-events-none"
              />
            </>
          )}

          {/* Center Choreography: CF Ring Seal + 1956→2026 Counter + Masked Brand Name */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{
              opacity: phase === 'opening' ? 0 : 1,
              scale: phase === 'opening' ? 1.05 : 1,
            }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-white pointer-events-none"
          >
            {/* Seal with drawing circle */}
            <div className="relative w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center">
              <svg
                viewBox="0 0 120 120"
                className="absolute inset-0 w-full h-full -rotate-90"
                aria-hidden="true"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="55"
                  fill="none"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="1.5"
                />
                <motion.circle
                  cx="60"
                  cy="60"
                  r="55"
                  fill="none"
                  stroke="#8EC0E4"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
              <img
                src={COMPANY.logo}
                alt="Carlos Flores S.H."
                className="w-18 h-18 sm:w-20 sm:h-20 object-contain drop-shadow-lg"
              />
            </div>

            {/* Live Counter 1956 → 2026 */}
            <div className="mt-4 font-display text-5xl sm:text-6xl font-medium tracking-tight tabular-nums leading-none text-white">
              {year}
            </div>

            {/* Laser-revealed Company Title */}
            <motion.div
              initial={{ clipPath: 'inset(0 100% 0 0)' }}
              animate={{ clipPath: 'inset(0 0% 0 0)' }}
              transition={{ duration: 0.78, delay: 1.02, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 text-center"
            >
              <div className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-white">
                Carlos Flores <span className="text-[#8EC0E4]">S.H.</span>
              </div>
              <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#B6DCF5]">
                70 Años · Ferretería & Seguridad Industrial · Salta
              </div>
            </motion.div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
