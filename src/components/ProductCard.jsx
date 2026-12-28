import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Check } from 'lucide-react';

export default function ProductCard({ product, isAdded, onToggle }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className="group bg-white rounded-2xl border border-[#D7E6F3] hover:border-[#0B5B63] hover:shadow-lg transition-shadow flex flex-col overflow-hidden"
    >
      {/* Clean white product image stage */}
      <div className="relative h-48 sm:h-52 bg-white p-4 flex items-center justify-center border-b border-[#EDF4FA] overflow-hidden">
        {product.badge && (
          <span className="absolute top-3 left-3 z-10 rounded-full bg-[#0B5B63] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1">
            {product.badge}
          </span>
        )}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="max-h-40 max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Info & Animated Cart Button */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#1F6CA8]">
            <span>{product.brand}</span>
            <span className="text-[#5E788A] font-medium truncate">{product.category}</span>
          </div>
          <h3 className="mt-1.5 text-sm sm:text-[15px] font-bold text-[#0F293B] leading-snug">
            {product.name}
          </h3>
        </div>

        <motion.button
          type="button"
          onClick={() => onToggle(product.name)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
          className={`btn-sheen mt-4 w-full inline-flex items-center justify-center gap-1.5 rounded-lg py-2.5 px-3 text-xs font-semibold transition-colors cursor-pointer ${
            isAdded
              ? 'bg-emerald-50 border border-emerald-500/50 text-emerald-700 shadow-xs'
              : 'bg-[#EDF4FA] hover:bg-[#0B5B63] text-[#0F293B] hover:text-white'
          }`}
        >
          <AnimatePresence mode="wait" initial={false}>
            {isAdded ? (
              <motion.span
                key="added"
                initial={{ opacity: 0, scale: 0.75, y: 4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.75, y: -4 }}
                transition={{ type: 'spring', stiffness: 480, damping: 24 }}
                className="inline-flex items-center gap-1.5"
              >
                <Check className="w-3.5 h-3.5 stroke-[2.6]" />
                <span>Agregado a tu consulta</span>
              </motion.span>
            ) : (
              <motion.span
                key="add"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.16 }}
                className="inline-flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-90" />
                <span>Sumar a consulta</span>
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </motion.div>
  );
}
