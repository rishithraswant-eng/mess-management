import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { substitutions } from '../../data/substitutions';
import GlassCard from '../shared/GlassCard';
import { ArrowRight, TrendingDown, TrendingUp, Leaf, MapPin, Info } from 'lucide-react';

const CATEGORIES = ['All', 'Legumes', 'Grains', 'Sweeteners'];

export default function SubstitutionEngine() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const filtered = filter === 'All' ? substitutions : substitutions.filter(s => s.originalCategory === filter);

  return (
    <div className="page-container" style={{ paddingTop: 24 }}>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h1 className="section-title gradient-text mb-0">Local Substitution Engine</h1>
        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map(c => (
            <button key={c} id={`sub-filter-${c}`}
              onClick={() => setFilter(c)}
              style={{
                padding: '6px 14px', borderRadius: 99, fontSize: 12, fontFamily: 'DM Sans, sans-serif',
                border: '1px solid', cursor: 'pointer', transition: 'all 0.2s',
                background: filter === c ? 'var(--mint)' : 'transparent',
                color: filter === c ? 'var(--base)' : 'rgba(255,255,255,0.5)',
                borderColor: filter === c ? 'var(--mint)' : 'rgba(255,255,255,0.12)',
              }}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((sub, i) => (
          <motion.div key={sub.id}
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}>
            <GlassCard className="p-5 cursor-pointer"
              style={{ borderColor: selected === sub.id ? 'rgba(0,229,160,0.4)' : 'rgba(255,255,255,0.08)' }}
              onClick={() => setSelected(selected === sub.id ? null : sub.id)}>
              
              {/* Header: Original → Local */}
              <div className="flex items-stretch gap-3 mb-4">
                {/* Original (red tint) */}
                <div className="flex-1 p-3 rounded-xl" style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}>
                  <div style={{ fontSize: 10, color: '#f87171', fontFamily: 'Syne, sans-serif', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Original</div>
                  <div style={{ fontSize: 14, fontWeight: 700, fontFamily: 'Syne, sans-serif' }}>{sub.original}</div>
                  <div className="badge badge-red mt-1.5" style={{ fontSize: 9 }}>{sub.originalCategory}</div>
                </div>
                
                {/* Arrow */}
                <div className="flex items-center">
                  <ArrowRight size={18} style={{ color: 'var(--mint)' }} />
                </div>

                {/* Local (green tint) */}
                <div className="flex-1 p-3 rounded-xl" style={{ background: 'rgba(0,229,160,0.08)', border: '1px solid rgba(0,229,160,0.2)' }}>
                  <div style={{ fontSize: 10, color: 'var(--mint)', fontFamily: 'Syne, sans-serif', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Local Alt.</div>
                  <div style={{ fontSize: 13, fontWeight: 700, fontFamily: 'Syne, sans-serif' }}>{sub.localAlternative}</div>
                  <div className="badge badge-mint mt-1.5" style={{ fontSize: 9 }}>Local ✓</div>
                </div>
              </div>

              {/* Metrics row */}
              <div className="flex items-center gap-4 mb-4">
                {/* Nutritional match ring */}
                <div style={{ width: 56, height: 56, flexShrink: 0 }}>
                  <CircularProgressbar value={sub.nutritionalMatch}
                    text={`${sub.nutritionalMatch}%`}
                    styles={buildStyles({
                      textSize: '24px',
                      textColor: 'rgba(255,255,255,0.85)',
                      pathColor: '#00E5A0',
                      trailColor: 'rgba(255,255,255,0.06)',
                    })} />
                </div>
                <div className="flex flex-col gap-1.5 flex-1">
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', fontFamily: 'Syne, sans-serif', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Nutritional match</div>
                  {/* Cost diff */}
                  <div className="flex items-center gap-2">
                    {sub.costDifference < 0 ? (
                      <><TrendingDown size={14} style={{ color: '#22c55e' }} />
                        <span style={{ fontSize: 13, color: '#22c55e', fontFamily: 'JetBrains Mono, monospace', fontWeight: 600 }}>{sub.costDifference}% cheaper</span></>
                    ) : (
                      <><TrendingUp size={14} style={{ color: 'var(--amber)' }} />
                        <span style={{ fontSize: 13, color: 'var(--amber)', fontFamily: 'JetBrains Mono, monospace', fontWeight: 600 }}>+{sub.costDifference}% cost</span></>
                    )}
                  </div>
                  {/* CO2 */}
                  <div className="flex items-center gap-1.5">
                    <Leaf size={12} style={{ color: '#22c55e' }} />
                    <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', fontFamily: 'DM Sans, sans-serif' }}>CO₂ saved: {sub.co2Saving}</span>
                  </div>
                </div>
              </div>

              {/* Sourcing & menu badge */}
              <div className="flex items-center gap-2 mb-3">
                <MapPin size={11} style={{ color: 'rgba(255,255,255,0.3)' }} />
                <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', fontFamily: 'DM Sans, sans-serif' }}>{sub.sourcingLocation}</span>
                {sub.alreadyInMenu && (
                  <span className="badge badge-mint ml-auto" style={{ fontSize: 9 }}>In Menu ✓</span>
                )}
              </div>

              {/* Expandable notes */}
              <AnimatePresence>
                {selected === sub.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-2 pt-3 border-t"
                    style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                    <div className="flex items-start gap-2">
                      <Info size={13} style={{ color: 'rgba(255,255,255,0.3)', flexShrink: 0, marginTop: 2 }} />
                      <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', lineHeight: 1.6, fontFamily: 'DM Sans, sans-serif' }}>
                        {sub.notes}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Summary bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-8 glass-card p-6"
        style={{ background: 'rgba(0,229,160,0.04)', borderColor: 'rgba(0,229,160,0.15)' }}>
        <h3 style={{ fontSize: 15, fontFamily: 'Syne, sans-serif', fontWeight: 700, marginBottom: 12, color: 'var(--mint)' }}>
          📊 If All Substitutions Applied
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Avg Nutritional Match', value: `${Math.round(substitutions.reduce((s, x) => s + x.nutritionalMatch, 0) / substitutions.length)}%`, color: 'var(--mint)' },
            { label: 'Avg Cost Reduction', value: `${Math.abs(Math.round(substitutions.reduce((s, x) => s + x.costDifference, 0) / substitutions.length))}%`, color: '#22c55e' },
            { label: 'Items with Local Alts', value: `${substitutions.length}/${substitutions.length}`, color: 'var(--amber)' },
            { label: 'Already in Menu', value: `${substitutions.filter(x => x.alreadyInMenu).length}/${substitutions.length}`, color: '#7C3AED' },
          ].map(({ label, value, color }) => (
            <div key={label} className="text-center">
              <div style={{ fontFamily: 'Orbitron, monospace', fontSize: 22, fontWeight: 700, color }}>{value}</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 4, fontFamily: 'DM Sans, sans-serif' }}>{label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
