import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Mail, Send, X, Star, ExternalLink } from 'lucide-react';
import { COMPANY } from '../data/catalogData';

export default function ContactFooter({ quoteItems, onRemoveQuote, onClearQuote }) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const mapEmbedUrl = `https://www.google.com/maps?q=${COMPANY.coords.lat},${COMPANY.coords.lng}&z=16&output=embed`;

  const buildFullText = () => {
    const lines = [
      'Hola Carlos Flores S.H., les escribo desde la web oficial:',
      name.trim() ? `• Nombre: ${name.trim()}` : null,
      company.trim() ? `• Empresa / Ferretería: ${company.trim()}` : null,
      phone.trim() ? `• Teléfono: ${phone.trim()}` : null,
      quoteItems.length > 0
        ? `• Productos / Rubros seleccionados:\n${quoteItems.map((i) => `  - ${i}`).join('\n')}`
        : null,
      message.trim() ? `• Consulta: ${message.trim()}` : null,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const waHref = `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
    buildFullText()
  )}`;
  const mailHref = `mailto:${COMPANY.emailSales}?subject=${encodeURIComponent(
    `Consulta Web — ${company.trim() || name.trim() || 'Cliente'}`
  )}&body=${encodeURIComponent(buildFullText())}`;

  return (
    <>
      <section id="contacto" className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#0B5B63] bg-[#EDF4FA] px-4 py-1.5 rounded-full mb-3">
              Contacto Directo
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#0F293B]">
              Estamos en Salta Capital para asesorarte
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#4E687B]">
              Visitanos en nuestra casa central, llamanos a nuestras líneas rotativas o envianos tu pedido directamente por WhatsApp o correo electrónico.
            </p>
          </div>

          {/* 4 Official Contact Info Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            <a
              href={COMPANY.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-[#D2E4F4] bg-[#EDF4FA]/60 hover:border-[#0B5B63] p-5 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-[#0B5B63] text-white flex items-center justify-center mb-3">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#1F6CA8]">Visítenos</div>
              <div className="mt-1 text-sm font-bold text-[#0F293B]">{COMPANY.address}</div>
              <div className="text-xs text-[#4E687B]">{COMPANY.city}</div>
            </a>

            <a
              href={`tel:${COMPANY.phoneRaw}`}
              className="rounded-2xl border border-[#D2E4F4] bg-[#EDF4FA]/60 hover:border-[#0B5B63] p-5 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-[#0B5B63] text-white flex items-center justify-center mb-3">
                <Phone className="w-5 h-5" />
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#1F6CA8]">Llámenos</div>
              <div className="mt-1 text-sm font-bold text-[#0F293B]">{COMPANY.phoneDisplay}</div>
              <div className="text-xs text-[#4E687B]">Líneas Rotativas</div>
            </a>

            <div className="rounded-2xl border border-[#D2E4F4] bg-[#EDF4FA]/60 p-5">
              <div className="w-10 h-10 rounded-lg bg-[#0B5B63] text-white flex items-center justify-center mb-3">
                <Clock className="w-5 h-5" />
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#1F6CA8]">
                Horario de atención
              </div>
              <div className="mt-1 text-sm font-bold text-[#0F293B]">Lun a Vie · 08:00 a 17:00</div>
              <div className="text-xs text-[#4E687B]">Sábados y domingos cerrado</div>
            </div>

            <div className="rounded-2xl border border-[#D2E4F4] bg-[#EDF4FA]/60 p-5">
              <div className="w-10 h-10 rounded-lg bg-[#0B5B63] text-white flex items-center justify-center mb-3">
                <Mail className="w-5 h-5" />
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#1F6CA8]">
                Envíenos un mail
              </div>
              <a
                href={`mailto:${COMPANY.emailSales}`}
                className="mt-1 block text-xs sm:text-sm font-bold text-[#0F293B] hover:text-[#0B5B63] truncate"
              >
                {COMPANY.emailSales}
              </a>
              <a
                href={`mailto:${COMPANY.emailAdmin}`}
                className="block text-xs text-[#4E687B] hover:text-[#0B5B63] truncate"
              >
                {COMPANY.emailAdmin}
              </a>
            </div>
          </div>

          {/* Form + Real Google Map */}
          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Inquiry / Quote Form */}
            <div className="lg:col-span-6 rounded-2xl border border-[#D2E4F4] bg-[#EDF4FA]/50 p-6 sm:p-8">
              <h3 className="font-display text-2xl font-medium text-[#0F293B]">
                Envianos tu consulta o pedido
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#4E687B] mb-6">
                Todos los productos que sumaste del catálogo se incluyen automáticamente.
              </p>

              {quoteItems.length > 0 && (
                <div className="mb-5 rounded-xl bg-white border border-[#C9DFEF] p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0B5B63]">
                      Productos seleccionados ({quoteItems.length})
                    </span>
                    <button
                      type="button"
                      onClick={onClearQuote}
                      className="text-xs text-[#5E788A] hover:text-rose-600 cursor-pointer"
                    >
                      Limpiar
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {quoteItems.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1 rounded-full bg-[#EDF4FA] border border-[#CFE1F0] text-[#0F293B] text-xs px-2.5 py-1"
                      >
                        <span className="truncate max-w-[230px]">{item}</span>
                        <button
                          type="button"
                          onClick={() => onRemoveQuote(item)}
                          aria-label={`Quitar ${item}`}
                          className="text-[#5E788A] hover:text-[#0F293B] cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F293B] mb-1">
                      Nombre y Apellido
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Tu nombre"
                      className="w-full rounded-lg border border-[#C9DFEF] bg-white px-3.5 py-2.5 text-sm text-[#0F293B] focus:outline-none focus:border-[#0B5B63]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F293B] mb-1">
                      Empresa / Ferretería
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Opcional"
                      className="w-full rounded-lg border border-[#C9DFEF] bg-white px-3.5 py-2.5 text-sm text-[#0F293B] focus:outline-none focus:border-[#0B5B63]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F293B] mb-1">
                    Teléfono / WhatsApp
                  </label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ej. 387 ..."
                    className="w-full rounded-lg border border-[#C9DFEF] bg-white px-3.5 py-2.5 text-sm text-[#0F293B] focus:outline-none focus:border-[#0B5B63]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F293B] mb-1">
                    Mensaje o listado adicional
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Cantidades, talles, marcas o consulta técnica..."
                    className="w-full rounded-lg border border-[#C9DFEF] bg-white px-3.5 py-2.5 text-sm text-[#0F293B] focus:outline-none focus:border-[#0B5B63]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <motion.a
                    href={waHref}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                    className="btn-sheen group flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B5B63] hover:bg-[#074147] text-white text-sm font-semibold py-3 px-5 shadow-sm transition-colors"
                  >
                    <Send className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    <span>Enviar por WhatsApp</span>
                  </motion.a>
                  <motion.a
                    href={mailHref}
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#0B5B63] text-[#0B5B63] hover:bg-[#0B5B63] hover:text-white text-sm font-semibold py-3 px-5 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Enviar por Mail</span>
                  </motion.a>
                </div>
              </div>
            </div>

            {/* Right: Google Maps + Rating Badge */}
            <div className="lg:col-span-6 flex flex-col gap-4">
              <div className="relative flex-1 min-h-[340px] rounded-2xl overflow-hidden border border-[#C9DFEF] bg-[#EDF4FA]">
                <iframe
                  title="Mapa Carlos Flores S.H. - Deán Funes 1148, Salta"
                  src={mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[340px] border-0"
                />
              </div>

              <a
                href={COMPANY.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-4 rounded-xl border border-[#D2E4F4] bg-[#EDF4FA]/60 hover:border-[#0B5B63] px-5 py-3.5 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-0.5 text-amber-500">
                    {[1, 2, 3, 4].map((i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500" />
                    ))}
                    <Star className="w-4 h-4 fill-amber-500/35" />
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#0F293B]">
                    {COMPANY.rating} ★ en Google Maps{' '}
                    <span className="font-normal text-[#4E687B]">
                      ({COMPANY.reviewsCount} reseñas)
                    </span>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B5B63] shrink-0">
                  Ver mapa
                  <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Official Brand Footer */}
      <footer className="bg-[#0B5B63] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 flex items-center gap-4">
            <img
              src={COMPANY.logo}
              alt="Carlos Flores S.H."
              className="w-14 h-14 object-contain shrink-0"
            />
            <div>
              <div className="font-display text-xl font-semibold text-white">
                {COMPANY.name}
              </div>
              <div className="text-xs text-[#CBE6F7]">{COMPANY.tagline}</div>
            </div>
          </div>

          <div className="md:col-span-4 text-xs text-[#D9EEFB] space-y-1">
            <div>{COMPANY.fullAddress}</div>
            <div>Tel. {COMPANY.phoneDisplay} — Líneas Rotativas</div>
            <div>{COMPANY.hours}</div>
          </div>

          <div className="md:col-span-3 md:text-right text-xs text-[#D9EEFB] space-y-1">
            <a href={`mailto:${COMPANY.emailAdmin}`} className="block hover:text-white">
              {COMPANY.emailAdmin}
            </a>
            <a href={`mailto:${COMPANY.emailSales}`} className="block hover:text-white">
              {COMPANY.emailSales}
            </a>
            <a
              href={COMPANY.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-block font-semibold text-[#8EC0E4] hover:text-white pt-1"
            >
              Instagram {COMPANY.instagramHandle}
            </a>
          </div>
        </div>

        <div className="border-t border-white/15 bg-[#074147] py-4 px-4">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#B6DCF5]">
            <span>
              © {new Date().getFullYear()} {COMPANY.name} · 70 años acompañando a la industria y ferreterías del Norte Argentino.
            </span>
            <a
              href="https://stl-portfolio.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-white/90 hover:text-white underline underline-offset-4 decoration-[#8EC0E4]/60 hover:decoration-white transition-colors"
            >
              Hecho por STL - Soluciones Tecnológicas Lautaro
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
