import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, Menu, X, ClipboardList } from 'lucide-react';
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

export default function Header({ quoteCount, onOpenQuote }) {
  const [mobileOpen, setMobileOpen] = useState(false);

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

      {/* Main Brand Row (Official Sky-Mist header feel + crisp white) */}
      <div className="bg-gradient-to-r from-[#EDF4FA] via-white to-[#EDF4FA] border-b border-[#DDEBF6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <a href="#inicio" className="flex items-center gap-3.5 group">
            <img
              src={COMPANY.logo}
              alt="Logo oficial Carlos Flores S.H."
              className="w-12 h-12 sm:w-14 sm:h-14 object-contain drop-shadow-sm shrink-0"
            />
            <div>
              <div className="font-display text-xl sm:text-2xl font-semibold text-[#1F6CA8] leading-tight tracking-tight group-hover:text-[#0B5B63] transition-colors">
                {COMPANY.name}
              </div>
              <div className="text-xs sm:text-sm text-[#3B7197] font-medium">
                {COMPANY.tagline}
              </div>
            </div>
          </a>

          <div className="flex items-center gap-3">
            <div className="hidden lg:block text-right pr-3 border-r border-[#C9DFEF]">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#0B5B63]">
                70 Años de Trayectoria
              </div>
              <div className="text-xs text-[#4E687B]">{COMPANY.hours}</div>
            </div>

            <motion.button
              type="button"
              onClick={onOpenQuote}
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 24 }}
              className="btn-sheen inline-flex items-center gap-2 rounded-lg bg-[#0B5B63] hover:bg-[#074147] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 transition-colors shadow-sm cursor-pointer"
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

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Abrir menú"
              className="lg:hidden p-2 rounded-lg border border-[#C9DFEF] text-[#0F293B] hover:bg-[#EDF4FA] cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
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

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0B5B63] text-white px-4 py-3 space-y-1 border-t border-white/10">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-md text-sm font-medium hover:bg-[#074147] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
