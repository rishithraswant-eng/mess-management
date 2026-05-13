import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { origins, VIT_LOCATION } from '../../data/origins';
import GlassCard from '../shared/GlassCard';
import { Filter } from 'lucide-react';

const SOURCE_COLORS = { local: '#00E5A0', regional: '#F5A623', nonLocal: '#ef4444' };
const getSourceType = (data) => {
  if (data.locallySourced) return 'local';
  const d = haverDist(VIT_LOCATION.lat, VIT_LOCATION.lng, data.lat, data.lng);
  return d < 500 ? 'regional' : 'nonLocal';
};
function haverDist(lat1, lon1, lat2, lon2) {
  const R = 6371, dLat = (lat2-lat1)*Math.PI/180, dLon = (lon2-lon1)*Math.PI/180;
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLon/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

// Simple India-centric SVG map with connection lines
export default function OriginHeatmap() {
  const [filter, setFilter] = useState('all'); // 'all'|'local'|'nonlocal'
  const [minFreq, setMinFreq] = useState(0);
  const [tooltip, setTooltip] = useState(null);
  const svgRef = useRef(null);

  // Map projection: approx lat-lng to SVG coordinates for India/South Asia
  const PROJECT_W = 600, PROJECT_H = 500;
  const project = (lat, lng) => {
    // Bounds: lat 5-38, lng 68-98
    const x = ((lng - 68) / (98 - 68)) * PROJECT_W;
    const y = ((38 - lat) / (38 - 5)) * PROJECT_H;
    return { x, y };
  };

  const vitPos = project(VIT_LOCATION.lat, VIT_LOCATION.lng);

  const items = useMemo(() => Object.entries(origins)
    .filter(([, d]) => {
      if (filter === 'local' && !d.locallySourced) return false;
      if (filter === 'nonlocal' && d.locallySourced) return false;
      if (d.monthlyFrequency < minFreq) return false;
      return true;
    })
    .map(([name, data]) => ({
      name, ...data,
      pos: project(data.lat, data.lng),
      sourceType: getSourceType(data),
    })), [filter, minFreq]);

  return (
    <div className="page-container" style={{ paddingTop: 24 }}>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h1 className="section-title gradient-text-violet mb-0">Ingredient Origin Heatmap</h1>
        <div className="flex flex-wrap gap-3 items-center">
          <div className="flex gap-2">
            {[['all', 'All'], ['local', 'Local'], ['nonlocal', 'Non-Local']].map(([val, label]) => (
              <button key={val} id={`origin-filter-${val}`}
                onClick={() => setFilter(val)}
                style={{ padding: '6px 12px', borderRadius: 8, border: '1px solid', fontSize: 12, cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'DM Sans, sans-serif', background: filter === val ? 'rgba(124,58,237,0.2)' : 'transparent', color: filter === val ? '#a78bfa' : 'rgba(255,255,255,0.5)', borderColor: filter === val ? 'rgba(124,58,237,0.4)' : 'rgba(255,255,255,0.1)' }}>
                {label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', fontFamily: 'DM Sans, sans-serif' }}>Min freq:</span>
            <input type="range" id="origin-freq-slider" min={0} max={200} value={minFreq} onChange={e => setMinFreq(parseInt(e.target.value))}
              style={{ accentColor: 'var(--mint)', width: 80 }} />
            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', fontFamily: 'JetBrains Mono, monospace', minWidth: 24 }}>{minFreq}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Map SVG */}
        <GlassCard className="xl:col-span-2 p-5 relative" style={{ overflow: 'hidden' }}>
          <svg ref={svgRef} viewBox={`0 0 ${PROJECT_W} ${PROJECT_H}`} style={{ width: '100%', height: 400, background: 'linear-gradient(180deg, #0a0e1a 0%, #0d1a2e 100%)', borderRadius: 12 }}>
            {/* Grid lines */}
            {[...Array(7)].map((_, i) => (
              <line key={`h${i}`} x1={0} y1={i * (PROJECT_H / 6)} x2={PROJECT_W} y2={i * (PROJECT_H / 6)} stroke="rgba(255,255,255,0.04)" strokeWidth={1} />
            ))}
            {[...Array(8)].map((_, i) => (
              <line key={`v${i}`} x1={i * (PROJECT_W / 7)} y1={0} x2={i * (PROJECT_W / 7)} y2={PROJECT_H} stroke="rgba(255,255,255,0.04)" strokeWidth={1} />
            ))}

            {/* Connection lines FROM VIT */}
            {items.map(({ name, pos, sourceType, monthlyFrequency }) => (
              <motion.line
                key={`line-${name}`}
                x1={vitPos.x} y1={vitPos.y} x2={pos.x} y2={pos.y}
                stroke={SOURCE_COLORS[sourceType]}
                strokeWidth={Math.max(0.5, (monthlyFrequency / 300) * 3)}
                strokeOpacity={0.35}
                strokeDasharray="4 4"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, delay: 0.2 }}
              />
            ))}

            {/* Origin dots */}
            {items.map(({ name, pos, sourceType, monthlyFrequency, region }) => (
              <g key={`dot-${name}`} onMouseEnter={(e) => setTooltip({ name, region, monthlyFrequency, sourceType, x: e.clientX, y: e.clientY })}
                onMouseLeave={() => setTooltip(null)} style={{ cursor: 'pointer' }}>
                <circle cx={pos.x} cy={pos.y}
                  r={Math.max(4, Math.min(14, monthlyFrequency / 20))}
                  fill={SOURCE_COLORS[sourceType]}
                  fillOpacity={0.75}
                  stroke={SOURCE_COLORS[sourceType]}
                  strokeWidth={1.5}
                  strokeOpacity={0.9}
                />
              </g>
            ))}

            {/* VIT Vellore pulse marker */}
            <g>
              <circle cx={vitPos.x} cy={vitPos.y} r={16} fill="rgba(0,229,160,0.06)" stroke="rgba(0,229,160,0.3)" strokeWidth={1}>
                <animate attributeName="r" values="12;20;12" dur="2.5s" repeatCount="indefinite" />
                <animate attributeName="strokeOpacity" values="0.4;0;0.4" dur="2.5s" repeatCount="indefinite" />
              </circle>
              <circle cx={vitPos.x} cy={vitPos.y} r={6} fill="#00E5A0" />
              <text x={vitPos.x + 9} y={vitPos.y + 4} fill="#00E5A0" fontSize={10} fontFamily="Syne, sans-serif" fontWeight={700}>VIT</text>
            </g>
          </svg>

          {/* Tooltip */}
          {tooltip && (
            <div style={{ position: 'fixed', left: tooltip.x + 12, top: tooltip.y - 40, zIndex: 9999, pointerEvents: 'none', boxShadow: '0 8px 32px rgba(0,0,0,0.5)', padding: '8px 12px', background: 'rgba(20,27,45,0.97)', border: '1px solid rgba(255,255,255,0.10)', backdropFilter: 'blur(20px)', borderRadius: 10 }}>
              <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 13 }}>{tooltip.name}</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>{tooltip.region}</div>
              <div style={{ fontSize: 11, color: SOURCE_COLORS[tooltip.sourceType], fontFamily: 'JetBrains Mono, monospace' }}>freq: {tooltip.monthlyFrequency}/mo</div>
            </div>
          )}

          {/* Legend */}
          <div className="flex gap-4 mt-3 flex-wrap">
            {[['local', 'Local (≤150km)'], ['regional', 'Regional (150–500km)'], ['nonLocal', 'Non-Local (>500km)']].map(([type, label]) => (
              <div key={type} className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full" style={{ background: SOURCE_COLORS[type] }} />
                <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', fontFamily: 'DM Sans, sans-serif' }}>{label}</span>
              </div>
            ))}
            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', fontFamily: 'DM Sans, sans-serif', marginLeft: 'auto' }}>Dot size ∝ monthly frequency</span>
          </div>
        </GlassCard>

        {/* Table */}
        <GlassCard className="p-4" style={{ overflow: 'auto', maxHeight: 460 }}>
          <h3 style={{ fontSize: 13, fontFamily: 'Syne, sans-serif', fontWeight: 700, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>
            {items.length} Ingredients
          </h3>
          <table className="data-table" style={{ width: '100%' }}>
            <thead>
              <tr>
                <th>Ingredient</th>
                <th>Region</th>
                <th>Freq</th>
                <th>Type</th>
              </tr>
            </thead>
            <tbody>
              {[...items].sort((a, b) => b.monthlyFrequency - a.monthlyFrequency).map(({ name, region, monthlyFrequency, sourceType }) => (
                <tr key={name}>
                  <td style={{ fontWeight: 600 }}>{name}</td>
                  <td style={{ color: 'rgba(255,255,255,0.45)', fontSize: 12 }}>{region}</td>
                  <td style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--mint)' }}>{monthlyFrequency}</td>
                  <td><span className="badge" style={{ background: `${SOURCE_COLORS[sourceType]}15`, color: SOURCE_COLORS[sourceType], border: `1px solid ${SOURCE_COLORS[sourceType]}30`, fontSize: 9 }}>{sourceType}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </GlassCard>
      </div>
    </div>
  );
}
