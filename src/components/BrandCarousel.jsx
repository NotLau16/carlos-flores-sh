import React from 'react';
import { BRANDS_ROW_1, BRANDS_ROW_2 } from '../data/catalogData';

export default function BrandCarousel() {
  return (
    <section id="marcas" className="py-20 sm:py-24 bg-white border-b border-[#DDEBF6] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
        <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#0B5B63] bg-[#EDF4FA] px-4 py-1.5 rounded-full mb-3">
          Nuestras Marcas Oficiales
        </span>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#0F293B]">
          Estas son las marcas y empresas que nos acompañan
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#4E687B] max-w-2xl mx-auto">
          Trabajamos de forma directa con las firmas líderes de ferretería,
          herramientas e higiene y seguridad industrial del país y del mundo.
        </p>
      </div>

      {/* Row 1: Gliding Left */}
      <div className="relative mb-5">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="brand-marquee-left flex items-center gap-4">
          {[...BRANDS_ROW_1, ...BRANDS_ROW_1].map((brand, idx) => (
            <div
              key={`${brand.name}-${idx}`}
              className="group w-40 sm:w-44 h-24 sm:h-28 shrink-0 rounded-xl border border-[#DCEAF6] bg-white hover:border-[#0B5B63] hover:shadow-md transition-all flex flex-col items-center justify-center p-3"
              title={brand.name}
            >
              <img
                src={brand.logo}
                alt={`Logo ${brand.name}`}
                className="max-h-14 sm:max-h-16 max-w-[125px] object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Gliding Right */}
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="brand-marquee-right flex items-center gap-4">
          {[...BRANDS_ROW_2, ...BRANDS_ROW_2].map((brand, idx) => (
            <div
              key={`${brand.name}-${idx}`}
              className="group w-40 sm:w-44 h-24 sm:h-28 shrink-0 rounded-xl border border-[#DCEAF6] bg-white hover:border-[#1F6CA8] hover:shadow-md transition-all flex flex-col items-center justify-center p-3"
              title={brand.name}
            >
              <img
                src={brand.logo}
                alt={`Logo ${brand.name}`}
                className="max-h-14 sm:max-h-16 max-w-[125px] object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>

      <p className="mt-8 text-center text-xs text-[#5E788A]">
        35 marcas oficiales que trabajan y confían en Carlos Flores S.H. · Pasá el cursor sobre el carrusel para pausar
      </p>
    </section>
  );
}
