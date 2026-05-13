import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup, Polyline, CircleMarker } from 'react-leaflet';
import L from 'leaflet';
import { traders, VIT_COORDS, haversineDistance } from '../../data/traders';
import GlassCard from '../shared/GlassCard';
import { Star, Phone, MapPin, Package, Award, Filter } from 'lucide-react';

const typeColors = { cooperative: '#00E5A0', wholesale: '#F5A623', 'farmer-collective': '#7C3AED' };
const typeLabels = { cooperative: 'Cooperative', wholesale: 'Wholesale', 'farmer-collective': 'Farmer Collective' };

function ReliabilityStars({ score }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={12} fill={i < score ? '#F5A623' : 'transparent'} stroke={i < score ? '#F5A623' : 'rgba(255,255,255,0.2)'} />
      ))}
    </div>
  );
}

export default function LocalTraders() {
  const [filterIngredient, setFilterIngredient] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [selected, setSelected] = useState(null);

  const allSupplies = useMemo(() => {
    const s = new Set();
    traders.forEach(t => t.supplies.forEach(x => s.add(x)));
    return ['all', ...Array.from(s).sort()];
  }, []);

  const filtered = useMemo(() => traders.filter(t =>
    (filterType === 'all' || t.type === filterType) &&
    (filterIngredient === 'all' || t.supplies.includes(filterIngredient))
  ), [filterType, filterIngredient]);

  return (
    <div className="page-container" style={{ paddingTop: 24 }}>
      <h1 className="section-title gradient-text-amber">Local Wholesale Traders</h1>

      {/* Filter Bar */}
      <GlassCard className="p-4 mb-6 flex flex-wrap gap-3 items-center">
        <Filter size={16} style={{ color: 'rgba(255,255,255,0.4)' }} />
        <select id="filter-ingredient" value={filterIngredient} onChange={e => setFilterIngredient(e.target.value)}
          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 8, color: 'var(--text-primary)', padding: '6px 10px', fontSize: 13, fontFamily: 'DM Sans, sans-serif', cursor: 'pointer' }}>
          {allSupplies.map(s => <option key={s} value={s}>{s === 'all' ? 'All Ingredients' : s}</option>)}
        </select>
        <select id="filter-type" value={filterType} onChange={e => setFilterType(e.target.value)}
          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 8, color: 'var(--text-primary)', padding: '6px 10px', fontSize: 13, fontFamily: 'DM Sans, sans-serif', cursor: 'pointer' }}>
          <option value="all">All Types</option>
          <option value="cooperative">Cooperative</option>
          <option value="wholesale">Wholesale</option>
          <option value="farmer-collective">Farmer Collective</option>
        </select>
        <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginLeft: 'auto', fontFamily: 'JetBrains Mono, monospace' }}>
          {filtered.length} traders
        </span>
      </GlassCard>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Map */}
        <GlassCard style={{ overflow: 'hidden', padding: 0, minHeight: 420 }}>
          <MapContainer
            center={[VIT_COORDS.lat, VIT_COORDS.lng]}
            zoom={12}
            style={{ height: 420, width: '100%' }}
            scrollWheelZoom={false}>
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              attribution='&copy; CartoDB'
            />
            {/* VIT marker */}
            <CircleMarker center={[VIT_COORDS.lat, VIT_COORDS.lng]} radius={10}
              pathOptions={{ color: '#00E5A0', fillColor: '#00E5A0', fillOpacity: 0.8, weight: 2 }}>
              <Popup>
                <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13 }}>
                  <strong style={{ color: '#00E5A0' }}>VIT Vellore</strong><br />
                  Main Campus
                </div>
              </Popup>
            </CircleMarker>
            {/* Trader markers + routes */}
            {filtered.map(t => (
              <React.Fragment key={t.id}>
                <Polyline
                  positions={[[VIT_COORDS.lat, VIT_COORDS.lng], [t.lat, t.lng]]}
                  pathOptions={{ color: typeColors[t.type], opacity: 0.4, weight: 1.5, dashArray: '5 5' }}
                />
                <CircleMarker center={[t.lat, t.lng]} radius={8}
                  pathOptions={{ color: typeColors[t.type], fillColor: typeColors[t.type], fillOpacity: 0.7, weight: 2 }}
                  eventHandlers={{ click: () => setSelected(t) }}>
                  <Popup>
                    <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, minWidth: 180 }}>
                      <strong>{t.name}</strong><br />
                      <span style={{ color: typeColors[t.type] }}>{typeLabels[t.type]}</span><br />
                      {haversineDistance(VIT_COORDS.lat, VIT_COORDS.lng, t.lat, t.lng)} km from VIT
                    </div>
                  </Popup>
                </CircleMarker>
              </React.Fragment>
            ))}
          </MapContainer>
        </GlassCard>

        {/* List */}
        <div className="flex flex-col gap-3 overflow-y-auto" style={{ maxHeight: 500 }}>
          {filtered.map((t, i) => {
            const dist = haversineDistance(VIT_COORDS.lat, VIT_COORDS.lng, t.lat, t.lng);
            const color = typeColors[t.type];
            return (
              <motion.div key={t.id}
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}>
                <GlassCard className="p-4 cursor-pointer"
                  style={{ borderColor: selected?.id === t.id ? color : 'rgba(255,255,255,0.08)', boxShadow: selected?.id === t.id ? `0 0 16px ${color}25` : 'none' }}
                  onClick={() => setSelected(t)}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="badge" style={{ background: `${color}15`, color, border: `1px solid ${color}30`, fontSize: 10 }}>{typeLabels[t.type]}</span>
                        <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', fontFamily: 'JetBrains Mono, monospace' }}>{dist} km</span>
                      </div>
                      <h3 style={{ fontSize: 14, fontFamily: 'Syne, sans-serif', fontWeight: 700, marginBottom: 4 }}>{t.name}</h3>
                      <div className="flex items-center gap-1 mb-2">
                        <MapPin size={11} style={{ color: 'rgba(255,255,255,0.35)' }} />
                        <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>{t.address}</span>
                      </div>
                      <div className="flex flex-wrap gap-1 mb-2">
                        {t.supplies.slice(0, 4).map(s => (
                          <span key={s} className="badge badge-mint" style={{ fontSize: 10 }}>{s}</span>
                        ))}
                        {t.supplies.length > 4 && <span className="badge" style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>+{t.supplies.length - 4}</span>}
                      </div>
                      <div className="flex gap-2 flex-wrap">
                        {t.certifications.map(c => (
                          <span key={c} className="badge badge-violet" style={{ fontSize: 9 }}><Award size={9} className="mr-0.5" />{c}</span>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <ReliabilityStars score={t.reliabilityScore} />
                      <span className="badge" style={{ background: t.priceIndex === 'low' ? 'rgba(34,197,94,0.12)' : 'rgba(245,166,35,0.12)', color: t.priceIndex === 'low' ? '#22c55e' : '#F5A623', border: `1px solid ${t.priceIndex === 'low' ? 'rgba(34,197,94,0.3)' : 'rgba(245,166,35,0.3)'}`, fontSize: 10 }}>
                        {t.priceIndex} price
                      </span>
                      <div className="flex items-center gap-1" style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>
                        <Phone size={10} />{t.contact}
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
