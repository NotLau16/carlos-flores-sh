import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { INSTAGRAM_MOMENTS, COMPANY } from '../data/catalogData';

export default function CommunitySection() {
  return (
    <section id="comunidad" className="py-20 sm:py-28 bg-[#EDF4FA] border-b border-[#D2E4F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#0B5B63] bg-white px-4 py-1.5 rounded-full border border-[#D2E4F4] mb-3">
              Presencia en el NOA · Instagram Oficial
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#0F293B]">
              Ferias, capacitaciones y comunidad salteña
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#4E687B] max-w-2xl">
              Registro real de nuestra participación en Argentina Mining 2026, jornadas técnicas con marcas internacionales y eventos en Salta.
            </p>
          </div>

          <motion.a
            href={COMPANY.instagram}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 400, damping: 24 }}
            className="btn-sheen group inline-flex items-center gap-2 rounded-lg bg-[#0B5B63] hover:bg-[#074147] text-white text-xs font-semibold px-5 py-3 transition-colors self-start md:self-auto shrink-0 shadow-sm"
          >
            <span>Seguir a {COMPANY.instagramHandle}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {INSTAGRAM_MOMENTS.map((item) => (
            <article
              key={item.title}
              className="group bg-white rounded-2xl border border-[#D2E4F4] overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
            >
              <div className="relative h-56 overflow-hidden bg-[#DDEBF6]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#1F6CA8] mb-1.5">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.tag}</span>
                </div>
                <h3 className="font-display text-lg font-medium text-[#0F293B] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4E687B]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
