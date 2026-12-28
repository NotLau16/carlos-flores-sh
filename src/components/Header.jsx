import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, ClipboardList, X, Send, Trash2 } from 'lucide-react';
import { COMPANY } from '../data/catalogData';

const NAV_ITEMS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#la-empresa', label: 'La Empresa' },
  { href: '#marcas', label: 'Marcas' },
  { href: '#novedades', label: 'Novedades' },
  { href: '#seguridad-e-higiene', label: 'Seguridad e Higiene' },
  { href: '#herramientas-electricas', label: 'Herramientas Eléctricas' },
  { href: '#ferreteria', label: 'Ferretería' },
  { href: '#contacto', label: 'Contacto' },
];

export default function Header({ quoteItems, onRemoveQuote, onClearQuote }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pedidoOpen, setPedidoOpen] = useState(false);
  const pedidoRef = useRef(null);

  const quoteCount = quoteItems.length;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (pedidoRef.current && !pedidoRef.current.contains(e.target)) {
        setPedidoOpen(false);
      }
    };
    if (pedidoOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [pedidoOpen]);

  const waHref = `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
    `Hola Carlos Flores S.H., quiero consultar disponibilidad y precio de los siguientes productos:\n${quoteItems
      .map((item) => `• ${item}`)
      .join('\n')}`
  )}`;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top Info Bar (Official steel-blue accent) */}
      <div className="bg-[#3B7197] text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-5 truncate">
            <a
              href={COMPANY.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 hover:text-[#DDEBF6] transition-colors truncate"
            >
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{COMPANY.fullAddress}</span>
            </a>
            <a
              href={`tel:${COMPANY.phoneRaw}`}
              className="hidden sm:flex items-center gap-1.5 hover:text-[#DDEBF6] transition-colors shrink-0"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" />
              <span>{COMPANY.phoneDisplay} (Líneas Rotativas)</span>
            </a>
          </div>

          <div className="hidden md:flex items-center gap-5 shrink-0">
            <a
              href={`mailto:${COMPANY.emailSales}`}
              className="flex items-center gap-1.5 hover:text-[#DDEBF6] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" />
              <span>{COMPANY.emailSales}</span>
            </a>
            <span className="opacity-40">|</span>
            <a
              href={COMPANY.instagram}
              target="_blank"
              rel="noreferrer"
              className="font-semibold hover:text-[#DDEBF6] transition-colors"
            >
              {COMPANY.instagramHandle}
            </a>
          </div>
        </div>
      </div>

      {/* Main Brand Row */}
      <div className="bg-gradient-to-r from-[#EDF4FA] via-white to-[#EDF4FA] border-b border-[#DDEBF6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-3">
          <a href="#inicio" className="flex items-center gap-3 group min-w-0">
            <img
              src={COMPANY.logo}
              alt="Logo oficial Carlos Flores S.H."
              className="w-11 h-11 sm:w-14 sm:h-14 object-contain drop-shadow-sm shrink-0"
            />
            <div className="min-w-0">
              <div className="font-display text-lg sm:text-2xl font-semibold text-[#1F6CA8] leading-tight tracking-tight group-hover:text-[#0B5B63] transition-colors truncate">
                {COMPANY.name}
              </div>
              <div className="text-[11px] sm:text-sm text-[#3B7197] font-medium truncate">
                {COMPANY.tagline}
              </div>
            </div>
          </a>

          <div className="flex items-center gap-2.5 shrink-0">
            <div className="hidden lg:block text-right pr-3 border-r border-[#C9DFEF]">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#0B5B63]">
                70 Años de Trayectoria
              </div>
              <div className="text-xs text-[#4E687B]">{COMPANY.hours}</div>
            </div>

            {/* Mi Pedido Button + Non-scrolling Popover */}
            <div ref={pedidoRef} className="relative">
              <motion.button
                type="button"
                onClick={() => {
                  setPedidoOpen((v) => !v);
                  setMobileOpen(false);
                }}
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                className="btn-sheen inline-flex items-center gap-2 rounded-lg bg-[#0B5B63] hover:bg-[#074147] text-white text-xs sm:text-sm font-semibold px-3.5 sm:px-4 py-2.5 transition-colors shadow-sm cursor-pointer"
              >
                <ClipboardList className="w-4 h-4" />
                <span className="hidden sm:inline">Mi Pedido</span>
                <AnimatePresence mode="popLayout">
                  {quoteCount > 0 && (
                    <motion.span
                      key={quoteCount}
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.4, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 520, damping: 20 }}
                      className="ml-0.5 inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-[#8EC0E4] text-[#074147] text-[11px] font-extrabold"
                    >
                      {quoteCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* Animated Popover Panel (stays in place, no forced scroll!) */}
              <AnimatePresence>
                {pedidoOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    className="absolute right-0 mt-2.5 w-[310px] sm:w-[360px] rounded-2xl bg-white border border-[#C9DFEF] shadow-[0_20px_50px_rgba(15,41,59,0.18)] overflow-hidden z-[70]"
                  >
                    <div className="flex items-center justify-between px-4 py-3 bg-[#EDF4FA] border-b border-[#D7E6F3]">
                      <div className="flex items-center gap-2">
                        <ClipboardList className="w-4 h-4 text-[#0B5B63]" />
                        <span className="text-xs font-bold uppercase tracking-wider text-[#0F293B]">
                          Productos seleccionados ({quoteCount})
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setPedidoOpen(false)}
                        aria-label="Cerrar panel"
                        className="p-1 rounded-md text-[#5E788A] hover:text-[#0F293B] hover:bg-white cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    {quoteCount === 0 ? (
                      <div className="p-5 text-center">
                        <div className="w-11 h-11 rounded-full bg-[#EDF4FA] text-[#0B5B63] flex items-center justify-center mx-auto mb-3">
                          <ClipboardList className="w-5 h-5" />
                        </div>
                        <p className="text-sm font-bold text-[#0F293B]">
                          Aún no seleccionaste productos
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#4E687B]">
                          Este espacio guarda los productos que elijas con el botón{' '}
                          <strong className="text-[#0B5B63]">«Sumar a consulta»</strong> en
                          los catálogos para pedir presupuesto todo junto.
                        </p>
                      </div>
                    ) : (
                      <div className="p-4">
                        <ul className="max-h-56 overflow-y-auto divide-y divide-[#EDF4FA] pr-1">
                          {quoteItems.map((item) => (
                            <li
                              key={item}
                              className="py-2.5 flex items-center justify-between gap-2 text-xs text-[#0F293B]"
                            >
                              <span className="font-medium leading-snug">{item}</span>
                              <button
                                type="button"
                                onClick={() => onRemoveQuote(item)}
                                aria-label={`Quitar ${item}`}
                                className="p-1 text-[#5E788A] hover:text-rose-600 shrink-0 cursor-pointer"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-4 pt-3 border-t border-[#EDF4FA] flex flex-col gap-2">
                          <a
                            href={waHref}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-sheen w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B5B63] hover:bg-[#074147] text-white text-xs font-semibold py-2.5 px-4 transition-colors"
                          >
                            <Send className="w-3.5 h-3.5" />
                            <span>Consultar estos productos por WhatsApp</span>
                          </a>
                          <button
                            type="button"
                            onClick={onClearQuote}
                            className="inline-flex items-center justify-center gap-1.5 text-[11px] font-medium text-[#5E788A] hover:text-rose-600 py-1 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Vaciar lista</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Animated Hamburger Button */}
            <motion.button
              type="button"
              onClick={() => {
                setMobileOpen((v) => !v);
                setPedidoOpen(false);
              }}
              whileTap={{ scale: 0.88 }}
              whileHover={{ scale: 1.05 }}
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileOpen}
              className="lg:hidden w-10 h-10 rounded-lg border border-[#C9DFEF] bg-white/80 hover:bg-[#EDF4FA] flex flex-col items-center justify-center gap-[5px] cursor-pointer transition-colors"
            >
              <motion.span
                animate={mobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                className="w-5 h-[2px] rounded-full bg-[#0F293B] block origin-center"
              />
              <motion.span
                animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.18 }}
                className="w-5 h-[2px] rounded-full bg-[#0F293B] block"
              />
              <motion.span
                animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                className="w-5 h-[2px] rounded-full bg-[#0F293B] block origin-center"
              />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Official Deep Teal Navigation Bar (#0B5B63) */}
      <nav className="hidden lg:block bg-[#0B5B63] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-4 py-3 text-[13px] font-medium tracking-wide text-white/95 hover:bg-[#074147] hover:text-white transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </div>
          <a
            href="#contacto"
            className="text-xs font-semibold uppercase tracking-wider text-[#B6DCF5] hover:text-white transition-colors"
          >
            Salta & Todo el NOA
          </a>
        </div>
      </nav>

      {/* Smooth Animated Mobile Nav Drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-[#0B5B63] text-white border-t border-white/10"
          >
            <div className="px-4 py-3 space-y-1">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.24, delay: idx * 0.035 }}
                  className="block px-3.5 py-2.5 rounded-lg text-sm font-medium hover:bg-[#074147] active:bg-[#074147] transition-colors"
                >
                  {item.label}
                </motion.a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
