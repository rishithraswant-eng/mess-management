import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../../store/useAppStore';
import {
  LayoutDashboard, Calendar, MapPin, Truck, Shuffle,
  Globe, Leaf, Activity, ChefHat
} from 'lucide-react';

const navItems = [
  { id: 1, icon: LayoutDashboard, label: 'Daily Menu', color: '#00E5A0' },
  { id: 2, icon: Calendar, label: 'Ingredient Breakdown', color: '#00B4D8' },
  { id: 3, icon: MapPin, label: 'Local Traders', color: '#F5A623' },
  { id: 4, icon: Truck, label: 'Supply Chain', color: '#ff6b6b' },
  { id: 5, icon: Shuffle, label: 'Substitutions', color: '#10b981' },
  { id: 6, icon: Globe, label: 'Origin Heatmap', color: '#8b5cf6' },
  { id: 7, icon: Leaf, label: 'Green Sourcing', color: '#22c55e' },
  { id: 8, icon: Activity, label: 'Live Stats', color: '#f59e0b' },
];

export default function Sidebar() {
  const { activeFeature, setActiveFeature } = useAppStore();
  const [hovered, setHovered] = useState(null);

  return (
    <aside className="sidebar" role="navigation" aria-label="Feature navigation">
      {/* Logo */}
      <div className="flex flex-col items-center mb-4">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-1"
          style={{ background: 'rgba(0,229,160,0.12)', border: '1px solid rgba(0,229,160,0.25)' }}>
          <ChefHat size={20} color="#00E5A0" />
        </div>
        <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.3)', fontFamily: 'Syne, sans-serif', fontWeight: 700, letterSpacing: '0.08em' }}>VIT</span>
      </div>

      <div style={{ width: '36px', height: '1px', background: 'rgba(255,255,255,0.08)', marginBottom: '8px' }} />

      {/* Nav items */}
      {navItems.map(({ id, icon: Icon, label, color }) => (
        <div key={id} className="relative flex items-center"
          onMouseEnter={() => setHovered(id)}
          onMouseLeave={() => setHovered(null)}>
          <button
            id={`nav-feature-${id}`}
            aria-label={label}
            aria-pressed={activeFeature === id}
            className="nav-btn"
            style={activeFeature === id ? { background: `${color}1A`, color } : {}}
            onClick={() => setActiveFeature(id)}>
            <Icon size={20} />
            {activeFeature === id && (
              <motion.div
                layoutId="active-pill"
                className="absolute right-0 w-0.5 h-6 rounded-l"
                style={{ background: color }}
              />
            )}
          </button>

          {/* Tooltip */}
          <AnimatePresence>
            {hovered === id && (
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.15 }}
                className="absolute left-14 z-50 whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-medium pointer-events-none"
                style={{ background: 'var(--surface2)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)', fontFamily: 'DM Sans, sans-serif', boxShadow: '0 4px 24px rgba(0,0,0,0.4)' }}>
                <span style={{ color }} className="mr-1">#{id}</span>{label}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}

      {/* User avatar at bottom */}
      <div className="mt-auto">
        <div className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
          style={{ background: 'linear-gradient(135deg, #00E5A0, #00B4D8)', fontSize: 14, fontWeight: 700, fontFamily: 'Syne, sans-serif', color: 'var(--base)' }}>
          V
        </div>
      </div>
    </aside>
  );
}
