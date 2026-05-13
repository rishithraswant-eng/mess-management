import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Popover } from '@headlessui/react';
import { getIngredients, hasVariableIngredients } from '../../data/ingredients';
import { AlertTriangle } from 'lucide-react';

export default function MealColumn({ title, dishes, color, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.02 }}
      className="glass-card p-5 flex flex-col gap-3"
      style={{ minHeight: 200 }}>
      {/* Header */}
      <div className="flex items-center gap-2 mb-2">
        <div className="w-2 h-2 rounded-full" style={{ background: color }} />
        <h3 style={{ fontSize: 13, fontFamily: 'Syne, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color }}>
          {title}
        </h3>
        <span className="ml-auto badge" style={{ background: `${color}15`, color, border: `1px solid ${color}30`, fontSize: 10 }}>
          {dishes.length} items
        </span>
      </div>
      {/* Dish chips */}
      <div className="flex flex-wrap gap-2">
        {dishes.map((dish, i) => (
          <DishChip key={i} dish={dish} color={color} index={i} />
        ))}
      </div>
    </motion.div>
  );
}

function DishChip({ dish, color, index }) {
  const ingr = getIngredients(dish);
  const isVariable = hasVariableIngredients(dish);

  return (
    <Popover className="relative">
      <Popover.Button as="div">
        <motion.span
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: index * 0.04, type: 'spring', stiffness: 300, damping: 24 }}
          className="dish-chip"
          style={{ borderColor: `${color}30`, background: `${color}0D` }}>
          {isVariable && <AlertTriangle size={12} style={{ color: 'var(--amber)' }} />}
          {dish}
        </motion.span>
      </Popover.Button>
      <Popover.Panel className="absolute z-50 bottom-full mb-2 left-0">
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-3 min-w-40"
          style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}>
          {isVariable ? (
            <p style={{ fontSize: 12, color: 'var(--amber)', fontFamily: 'DM Sans, sans-serif' }}>
              ⚠ Core ingredients vary
            </p>
          ) : (
            <>
              <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 6, fontFamily: 'Syne, sans-serif', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Ingredients</p>
              <div className="flex flex-wrap gap-1">
                {ingr.map((ing, i) => (
                  <span key={i} className="badge badge-mint" style={{ fontSize: 10 }}>{ing}</span>
                ))}
              </div>
            </>
          )}
        </motion.div>
      </Popover.Panel>
    </Popover>
  );
}
