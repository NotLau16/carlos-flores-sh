import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Zap, Wrench, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import ProductCard from './ProductCard';
import {
  NOVEDADES_PRODUCTS,
  SEGURIDAD_CATEGORIES,
  SEGURIDAD_PRODUCTS,
  ELECTRICAS_PRODUCTS,
  FERRETERIA_CATEGORIES,
  FERRETERIA_PRODUCTS,
} from '../data/catalogData';

export default function CatalogDivisions({ quoteItems, onToggleQuote }) {
  const [openSections, setOpenSections] = useState({
    novedades: false,
    seguridad: false,
    electricas: false,
    ferreteria: false,
  });
  const [segCat, setSegCat] = useState('Todos');
  const [ferrCat, setFerrCat] = useState('Todos');

  const toggleSection = (key) =>
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

  const selectSegCat = (cat) => {
    setSegCat(cat);
    setOpenSections((prev) => ({ ...prev, seguridad: true }));
  };

  const selectFerrCat = (cat) => {
    setFerrCat(cat);
    setOpenSections((prev) => ({ ...prev, ferreteria: true }));
  };

  const filteredSeg =
    segCat === 'Todos'
      ? SEGURIDAD_PRODUCTS
      : SEGURIDAD_PRODUCTS.filter((p) => p.category === segCat);

  const filteredFerr =
    ferrCat === 'Todos'
      ? FERRETERIA_PRODUCTS
      : FERRETERIA_PRODUCTS.filter((p) => p.category === ferrCat);

  return (
    <>
      {/* =========================================================
          DIVISION 1: NOVEDADES
         ========================================================= */}
      <section id="novedades" className="py-16 sm:py-22 bg-white border-b border-[#DDEBF6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-center bg-[#EDF4FA] rounded-2xl border border-[#D2E4F4] overflow-hidden shadow-xs">
            <div className="lg:col-span-6 h-60 sm:h-76 lg:h-full order-2 lg:order-1">
              <img
                src="/images/workwear-boots.jpg"
                alt="Novedades en calzado de seguridad e indumentaria técnica"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-7 sm:p-10 order-1 lg:order-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#0B5B63] bg-white px-3.5 py-1.5 rounded-full border border-[#D2E4F4] mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                Novedades · {NOVEDADES_PRODUCTS.length} productos
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#0F293B]">
                ¡Nuestras Novedades!
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4E687B]">
                Línea <strong>Funcional Ultralivianas</strong> para hombre y mujer, y accesorios de protección solar pensados para el trabajo en el Norte Argentino.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <motion.button
                  type="button"
                  onClick={() => toggleSection('novedades')}
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                  className="btn-sheen inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B5B63] hover:bg-[#074147] text-white text-sm font-semibold px-6 py-3.5 shadow-sm transition-colors cursor-pointer"
                >
                  <span>
                    {openSections.novedades
                      ? 'Ocultar Novedades'
                      : `Desplegar Novedades (${NOVEDADES_PRODUCTS.length})`}
                  </span>
                  <motion.span
                    animate={{ rotate: openSections.novedades ? 180 : 0 }}
                    transition={{ duration: 0.28, ease: 'easeInOut' }}
                    className="inline-flex"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.span>
                </motion.button>
              </div>
            </div>
          </div>

          <AnimatePresence initial={false}>
            {openSections.novedades && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <div className="pt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {NOVEDADES_PRODUCTS.map((prod) => (
                    <ProductCard
                      key={prod.id}
                      product={prod}
                      isAdded={quoteItems.includes(prod.name)}
                      onToggle={onToggleQuote}
                    />
                  ))}
                </div>
                <div className="mt-6 flex justify-center">
                  <button
                    type="button"
                    onClick={() => toggleSection('novedades')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#3B7197] hover:text-[#0B5B63] cursor-pointer"
                  >
                    <ChevronUp className="w-4 h-4" />
                    <span>Contraer Novedades</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* =========================================================
          DIVISION 2: SEGURIDAD E HIGIENE
         ========================================================= */}
      <section
        id="seguridad-e-higiene"
        className="py-16 sm:py-22 bg-[#EDF4FA] border-b border-[#D2E4F4]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Division Hero Banner */}
          <div className="grid lg:grid-cols-12 gap-8 items-center bg-white rounded-2xl border border-[#D2E4F4] overflow-hidden shadow-xs">
            <div className="lg:col-span-6 p-7 sm:p-10">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#0B5B63] bg-[#EDF4FA] px-3.5 py-1.5 rounded-full mb-4">
                <ShieldCheck className="w-3.5 h-3.5" />
                División Oficial · 15 Categorías
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#0F293B]">
                Catálogo de Seguridad e Higiene
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4E687B]">
                Protección integral de pies a cabeza con marcas líderes como <strong>3M, Libus, Funcional, Ombú, Eslingar, Deltaplus y Lakeland</strong>. Todos los rubros con asesoramiento técnico y capacitación sin cargo.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <motion.button
                  type="button"
                  onClick={() => toggleSection('seguridad')}
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                  className="btn-sheen inline-flex items-center gap-2 rounded-xl bg-[#0B5B63] hover:bg-[#074147] text-white text-sm font-semibold px-6 py-3.5 shadow-sm transition-colors cursor-pointer"
                >
                  <span>
                    {openSections.seguridad
                      ? 'Ocultar Catálogo EPP'
                      : `Ver Productos (${SEGURIDAD_PRODUCTS.length})`}
                  </span>
                  <motion.span
                    animate={{ rotate: openSections.seguridad ? 180 : 0 }}
                    transition={{ duration: 0.28, ease: 'easeInOut' }}
                    className="inline-flex"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.span>
                </motion.button>
              </div>
            </div>
            <div className="lg:col-span-6 h-60 sm:h-76 lg:h-full">
              <img
                src="/images/enhanced/epp-workbench.jpg"
                alt="Elementos de protección personal — Seguridad e Higiene"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Quick Category Chips (clicking any chip auto-expands!) */}
          <div className="mt-6">
            <div className="text-xs font-bold uppercase tracking-wider text-[#3B7197] mb-2.5">
              Elegí una categoría para desplegar directamente:
            </div>
            <div className="flex flex-wrap gap-2">
              {SEGURIDAD_CATEGORIES.map((cat) => {
                const active = openSections.seguridad && segCat === cat;
                return (
                  <motion.button
                    key={cat}
                    type="button"
                    onClick={() => selectSegCat(cat)}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0B5B63] text-white shadow-sm'
                        : 'bg-white text-[#3E586A] border border-[#CFE1F0] hover:border-[#0B5B63] hover:text-[#0B5B63]'
                    }`}
                  >
                    {cat}
                  </motion.button>
                );
              })}
            </div>
          </div>

          <AnimatePresence initial={false}>
            {openSections.seguridad && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <div className="pt-8">
                  {filteredSeg.length > 0 ? (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                      {filteredSeg.map((prod) => (
                        <ProductCard
                          key={prod.id}
                          product={prod}
                          isAdded={quoteItems.includes(prod.name)}
                          onToggle={onToggleQuote}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="bg-white rounded-2xl border border-[#D2E4F4] p-8 text-center">
                      <p className="font-semibold text-[#0F293B]">
                        Disponemos de stock mayorista completo en la categoría “{segCat}”.
                      </p>
                      <p className="mt-1 text-sm text-[#4E687B]">
                        Sumá esta línea a tu pedido y te enviamos la lista de modelos y precios actualizados.
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          onToggleQuote(`Seguridad e Higiene — Categoría: ${segCat}`)
                        }
                        className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#0B5B63] hover:bg-[#074147] text-white text-xs font-semibold px-5 py-2.5 cursor-pointer"
                      >
                        Sumar categoría “{segCat}” a mi consulta
                      </button>
                    </div>
                  )}

                  <div className="mt-6 flex justify-center">
                    <button
                      type="button"
                      onClick={() => toggleSection('seguridad')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#3B7197] hover:text-[#0B5B63] cursor-pointer"
                    >
                      <ChevronUp className="w-4 h-4" />
                      <span>Contraer Seguridad e Higiene</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* =========================================================
          DIVISION 3: HERRAMIENTAS ELÉCTRICAS (BOSCH PROFESSIONAL)
         ========================================================= */}
      <section
        id="herramientas-electricas"
        className="py-16 sm:py-22 bg-[#0B5B63] text-white border-b border-[#074147]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-center bg-white/8 rounded-2xl border border-white/15 overflow-hidden">
            <div className="lg:col-span-6 p-7 sm:p-10">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#B6DCF5] bg-white/10 px-3.5 py-1.5 rounded-full">
                  <Zap className="w-3.5 h-3.5" />
                  División Bosch Professional
                </span>
                <img
                  src="/images/brands/bosch.jpg"
                  alt="Bosch Professional"
                  className="h-8 rounded bg-white px-2 py-1 object-contain"
                />
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-white">
                Herramientas Eléctricas y Medición Láser
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#D9EEFB]">
                Amoladoras angulares, taladros industriales, niveles láser giratorios, medidores de distancia, trípodes y reglas graduadas Bosch Professional.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <motion.button
                  type="button"
                  onClick={() => toggleSection('electricas')}
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                  className="btn-sheen inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-[#EDF4FA] text-[#0B5B63] text-sm font-semibold px-6 py-3.5 shadow-sm transition-colors cursor-pointer"
                >
                  <span>
                    {openSections.electricas
                      ? 'Ocultar Herramientas Bosch'
                      : `Ver Equipos Bosch (${ELECTRICAS_PRODUCTS.length})`}
                  </span>
                  <motion.span
                    animate={{ rotate: openSections.electricas ? 180 : 0 }}
                    transition={{ duration: 0.28, ease: 'easeInOut' }}
                    className="inline-flex"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.span>
                </motion.button>
              </div>
            </div>

            <div className="lg:col-span-6 h-60 sm:h-76 lg:h-full">
              <img
                src="/images/power-laser.jpg"
                alt="Herramientas eléctricas y equipos de medición láser profesional"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <AnimatePresence initial={false}>
            {openSections.electricas && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <div className="pt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {ELECTRICAS_PRODUCTS.map((prod) => (
                    <ProductCard
                      key={prod.id}
                      product={prod}
                      isAdded={quoteItems.includes(prod.name)}
                      onToggle={onToggleQuote}
                    />
                  ))}
                </div>
                <div className="mt-6 flex justify-center">
                  <button
                    type="button"
                    onClick={() => toggleSection('electricas')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#B6DCF5] hover:text-white cursor-pointer"
                  >
                    <ChevronUp className="w-4 h-4" />
                    <span>Contraer Herramientas Eléctricas</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* =========================================================
          DIVISION 4: FERRETERÍA
         ========================================================= */}
      <section id="ferreteria" className="py-16 sm:py-22 bg-white border-b border-[#DDEBF6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Division Hero Banner */}
          <div className="grid lg:grid-cols-12 gap-8 items-center bg-[#EDF4FA] rounded-2xl border border-[#D2E4F4] overflow-hidden">
            <div className="lg:col-span-6 h-60 sm:h-76 lg:h-full order-2 lg:order-1">
              <img
                src="/images/enhanced/hardware-workbench.jpg"
                alt="Herramientas y ferretería mayorista"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-7 sm:p-10 order-1 lg:order-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#1F6CA8] bg-white px-3.5 py-1.5 rounded-full border border-[#D2E4F4] mb-4">
                <Wrench className="w-3.5 h-3.5" />
                División Oficial · 17 Rubros
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#0F293B]">
                Catálogo de Ferretería
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4E687B]">
                Surtido mayorista completo en herramientas manuales, corte, poda, palas, candados, cadenas, adhesivos, selladores y lubricantes de <strong>Biassoni, Bahco, Irimo, Ezeta, Sin Par, Fischer y Candados 606</strong>.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <motion.button
                  type="button"
                  onClick={() => toggleSection('ferreteria')}
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                  className="btn-sheen inline-flex items-center gap-2 rounded-xl bg-[#1F6CA8] hover:bg-[#0B5B63] text-white text-sm font-semibold px-6 py-3.5 shadow-sm transition-colors cursor-pointer"
                >
                  <span>
                    {openSections.ferreteria
                      ? 'Ocultar Catálogo Ferretería'
                      : `Ver Productos (${FERRETERIA_PRODUCTS.length})`}
                  </span>
                  <motion.span
                    animate={{ rotate: openSections.ferreteria ? 180 : 0 }}
                    transition={{ duration: 0.28, ease: 'easeInOut' }}
                    className="inline-flex"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.span>
                </motion.button>
              </div>
            </div>
          </div>

          {/* Quick Category Chips (clicking any chip auto-expands!) */}
          <div className="mt-6">
            <div className="text-xs font-bold uppercase tracking-wider text-[#3B7197] mb-2.5">
              Elegí un rubro para desplegar directamente:
            </div>
            <div className="flex flex-wrap gap-2">
              {FERRETERIA_CATEGORIES.map((cat) => {
                const active = openSections.ferreteria && ferrCat === cat;
                return (
                  <motion.button
                    key={cat}
                    type="button"
                    onClick={() => selectFerrCat(cat)}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1F6CA8] text-white shadow-sm'
                        : 'bg-[#EDF4FA] text-[#3E586A] border border-[#CFE1F0] hover:border-[#1F6CA8] hover:text-[#1F6CA8]'
                    }`}
                  >
                    {cat}
                  </motion.button>
                );
              })}
            </div>
          </div>

          <AnimatePresence initial={false}>
            {openSections.ferreteria && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <div className="pt-8">
                  {filteredFerr.length > 0 ? (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                      {filteredFerr.map((prod) => (
                        <ProductCard
                          key={prod.id}
                          product={prod}
                          isAdded={quoteItems.includes(prod.name)}
                          onToggle={onToggleQuote}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="bg-[#EDF4FA] rounded-2xl border border-[#D2E4F4] p-8 text-center">
                      <p className="font-semibold text-[#0F293B]">
                        Contamos con líneas mayoristas completas en “{ferrCat}”.
                      </p>
                      <p className="mt-1 text-sm text-[#4E687B]">
                        Sumá este rubro a tu consulta para recibir disponibilidad y precios de lista.
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          onToggleQuote(`Ferretería — Categoría: ${ferrCat}`)
                        }
                        className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#1F6CA8] hover:bg-[#0B5B63] text-white text-xs font-semibold px-5 py-2.5 cursor-pointer"
                      >
                        Sumar categoría “{ferrCat}” a mi consulta
                      </button>
                    </div>
                  )}

                  <div className="mt-6 flex justify-center">
                    <button
                      type="button"
                      onClick={() => toggleSection('ferreteria')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#3B7197] hover:text-[#0B5B63] cursor-pointer"
                    >
                      <ChevronUp className="w-4 h-4" />
                      <span>Contraer Ferretería</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
