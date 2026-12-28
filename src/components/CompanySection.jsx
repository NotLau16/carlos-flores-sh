import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, HeartHandshake, Award } from 'lucide-react';
import { COMPANY_STORY } from '../data/catalogData';

const PILLAR_ICONS = [Target, Eye, HeartHandshake, Award];

export default function CompanySection() {
  return (
    <section id="la-empresa" className="py-20 sm:py-28 bg-[#EDF4FA] border-b border-[#D2E4F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-16">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#0B5B63] bg-white px-4 py-1.5 rounded-full border border-[#D2E4F4] mb-3">
            La Empresa · Desde 1940
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#0F293B] leading-tight">
            Más de siete décadas acompañando el desarrollo del Norte Argentino
          </h2>
        </div>

        {/* Block 1: Nuestro Comienzo */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-4"
          >
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1F6CA8]">
              <span className="w-8 h-0.5 bg-[#1F6CA8]" />
              1940 — 1984
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#0F293B]">
              Nuestro comienzo
            </h3>
            {COMPANY_STORY.comienzo.map((para, idx) => (
              <p key={idx} className="text-sm sm:text-[15px] leading-relaxed text-[#3E586A]">
                {para}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="rounded-2xl overflow-hidden border border-[#C9DFEF] bg-white p-2 shadow-sm">
              <img
                src="/images/enhanced/deposito-4k.jpg?v=2"
                alt="Depósito y logística histórica de Carlos Flores S.H."
                className="w-full h-[300px] sm:h-[360px] object-cover rounded-xl"
              />
              <div className="px-3 py-2.5 flex items-center justify-between text-xs text-[#4E687B]">
                <span className="font-semibold text-[#0F293B]">Stock y Distribución Mayorista</span>
                <span>Salta · Jujuy · Tucumán · Santiago · Chaco</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Block 2: Presente y Futuro */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 order-2 lg:order-1"
          >
            <div className="rounded-2xl overflow-hidden border border-[#C9DFEF] bg-white p-2 shadow-sm">
              <img
                src="/images/enhanced/buloneria-4k.jpg?v=2"
                alt="Organización de bulonería y seguridad industrial"
                className="w-full h-[300px] sm:h-[360px] object-cover rounded-xl"
              />
              <div className="px-3 py-2.5 flex items-center justify-between text-xs text-[#4E687B]">
                <span className="font-semibold text-[#0F293B]">Ferretería & Seguridad Industrial</span>
                <span>Carlos Flores S.H. desde 1992</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 order-1 lg:order-2 space-y-4"
          >
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0B5B63]">
              <span className="w-8 h-0.5 bg-[#0B5B63]" />
              1992 — 2026
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#0F293B]">
              Presente y Futuro
            </h3>
            {COMPANY_STORY.presente.map((para, idx) => (
              <p key={idx} className="text-sm sm:text-[15px] leading-relaxed text-[#3E586A]">
                {para}
              </p>
            ))}

            {/* Training callout */}
            <div className="mt-4 rounded-xl bg-[#0B5B63] text-white p-5">
              <div className="font-bold text-sm">
                Capacitación, entrenamiento y asesoramiento sin cargo
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#D9EEFB]">
                Acompañamos a cada empresa y cuadrilla en la selección, uso correcto y normativa vigente de los productos que comercializamos.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Block 3: Una Gran Empresa (Misión, Visión, Valores, Compromiso) */}
        <div>
          <div className="text-center max-w-xl mx-auto mb-10">
            <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#0F293B]">
              Una Gran Empresa
            </h3>
            <p className="mt-2 text-sm text-[#4E687B]">
              Los principios que guían nuestro trabajo diario desde 1956.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {COMPANY_STORY.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx];
              return (
                <div
                  key={pillar.title}
                  className="bg-white rounded-2xl border border-[#D2E4F4] p-6 shadow-xs hover:border-[#0B5B63] transition-colors flex flex-col"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#EDF4FA] text-[#1F6CA8] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-display text-xl font-medium text-[#0F293B] mb-2.5">
                    {pillar.title}
                  </h4>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-[#4E687B]">
                    {pillar.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
