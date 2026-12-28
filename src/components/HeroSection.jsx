import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight, ShieldCheck, Wrench, Award, GraduationCap } from 'lucide-react';
import { HERO_SLIDES } from '../data/catalogData';

export default function HeroSection() {
  const [index, setIndex] = useState(0);
  const slide = HERO_SLIDES[index];

  // Reset autoplay timer cleanly whenever the user changes slide manually
  useEffect(() => {
    const timer = setTimeout(() => {
      setIndex((i) => (i + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearTimeout(timer);
  }, [index]);

  const prev = () => setIndex((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const next = () => setIndex((i) => (i + 1) % HERO_SLIDES.length);

  return (
    <section id="inicio" className="relative bg-[#0F293B]">
      {/* Full-Width Modern Commercial Slider */}
      <div className="relative min-h-[580px] sm:min-h-[600px] lg:min-h-[640px] flex items-center overflow-hidden">
        {/* All slides stacked & preloaded for instant, perfectly synchronized crossfade (zero lag or flash) */}
        <div className="absolute inset-0">
          {HERO_SLIDES.map((s, idx) => {
            const isActive = idx === index;
            return (
              <motion.div
                key={s.id}
                initial={false}
                animate={{
                  opacity: isActive ? 1 : 0,
                  scale: isActive ? 1 : 1.03,
                }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 pointer-events-none"
                style={{ zIndex: isActive ? 2 : 1 }}
              >
                <img
                  src={s.image}
                  alt={s.title}
                  className="w-full h-full object-cover object-center"
                />
              </motion.div>
            );
          })}
          {/* Single persistent gradient overlay so lighting never flickers */}
          <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#0B3042]/92 via-[#0B3042]/70 to-[#0B3042]/25 pointer-events-none" />
        </div>

        {/* Hero Copy — locked to the exact same transition timing */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-28 sm:pt-16 sm:pb-24 flex items-center">
          <div className="max-w-2xl text-white">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 px-4 py-1.5 text-xs font-semibold tracking-wider uppercase text-[#D9EEFB] mb-5">
                  {slide.badge}
                </span>

                <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-medium leading-[1.1] tracking-tight text-white">
                  {slide.title}
                </h1>

                <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#E1EEF7] max-w-xl">
                  {slide.subtitle}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <motion.a
                    href="#seguridad-e-higiene"
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                    className="btn-sheen group inline-flex items-center gap-2 rounded-lg bg-[#0B5B63] hover:bg-[#0E707A] border border-white/15 text-white font-semibold text-sm px-6 py-3.5 shadow-md transition-colors"
                  >
                    <span>Explorar Catálogo</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </motion.a>
                  <motion.a
                    href="#contacto"
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                    className="btn-sheen inline-flex items-center gap-2 rounded-lg bg-white hover:bg-[#EDF4FA] text-[#0F293B] font-semibold text-sm px-6 py-3.5 shadow-md transition-colors"
                  >
                    <span>Solicitar Presupuesto</span>
                  </motion.a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Carousel Arrows & Dots */}
        <div className="absolute bottom-6 left-0 right-0 z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setIndex(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === index ? 'w-9 bg-[#8EC0E4]' : 'w-2.5 bg-white/45 hover:bg-white/80'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              onClick={prev}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              aria-label="Anterior"
              className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            <motion.button
              type="button"
              onClick={next}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              aria-label="Siguiente"
              className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* 4 Key Value Pillars Strip */}
      <div className="bg-[#EDF4FA] border-b border-[#D2E4F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Award,
              title: 'Más de 70 Años',
              desc: 'Desde 1956 abasteciendo a Salta y todo el Norte Argentino.',
            },
            {
              icon: ShieldCheck,
              title: 'Seguridad Certificada',
              desc: 'Elementos de protección personal (EPP) de marcas líderes.',
            },
            {
              icon: Wrench,
              title: 'Ferretería Mayorista',
              desc: 'Herramientas manuales, eléctricas, fijaciones y obra.',
            },
            {
              icon: GraduationCap,
              title: 'Capacitación Sin Cargo',
              desc: 'Entrenamiento y asesoramiento técnico permanente para empresas.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-4 bg-white rounded-xl p-5 border border-[#D7E6F3] shadow-xs"
              >
                <div className="w-11 h-11 rounded-lg bg-[#0B5B63]/10 text-[#0B5B63] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-[#0F293B]">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#4E687B]">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
