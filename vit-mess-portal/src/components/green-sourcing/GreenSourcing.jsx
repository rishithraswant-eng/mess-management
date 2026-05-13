import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import GlassCard from '../shared/GlassCard';
import { Leaf, Award, Calendar, Package, Info, ExternalLink } from 'lucide-react';

ChartJS.register(ArcElement, Tooltip, Legend);

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

// Seasonal data: ingredient → months in-season (1-indexed)
const SEASONAL = {
  'Tomato': [2,3,4,10,11,12],
  'Brinjal': [1,2,3,9,10,11,12],
  'Okra': [4,5,6,7,8,9],
  'Coconut': [1,2,3,4,5,6,7,8,9,10,11,12],
  'Tamarind': [3,4,5,9,10,11],
  'Drumstick': [1,2,3,4,10,11,12],
  'Bitter Gourd': [4,5,6,7,8],
  'Raw Mango': [3,4,5,6],
  'Banana': [1,2,3,4,5,6,7,8,9,10,11,12],
  'Pumpkin': [7,8,9,10,11],
};

const SUPPLIERS = [
  { name: 'Aavin Cooperative', certification: 'ISO 22000, FSSAI', co2Rating: 'A+', costTier: 'Low', category: 'Dairy', verified: true },
  { name: 'Tamil Nadu Organic Farmers', certification: 'India Organic, PGS', co2Rating: 'A', costTier: 'Medium', category: 'Vegetables', verified: true },
  { name: 'Krishnagiri Ragi Co-op', certification: 'NABL, Organic', co2Rating: 'A+', costTier: 'Medium', category: 'Grains', verified: true },
  { name: 'Nilgiris Tea Board Depot', certification: 'Tea Board India, FSSAI', co2Rating: 'B+', costTier: 'Low', category: 'Beverages', verified: false },
  { name: 'Villupuram Palm Jaggery', certification: 'FSSAI', co2Rating: 'A', costTier: 'Low', category: 'Sweeteners', verified: true },
];

const BULK_MONTHS = [
  { item: 'Rice', month: 'Oct/Nov', savings: '₹12,000/month', shelf: '12mo' },
  { item: 'Wheat Flour', month: 'Apr/May', savings: '₹8,500/month', shelf: '3mo' },
  { item: 'Toor Dal', month: 'Jan/Feb', savings: '₹6,200/month', shelf: '6mo' },
  { item: 'Sugar', month: 'Nov/Dec', savings: '₹4,800/month', shelf: '12mo' },
  { item: 'Coconut Oil', month: 'Feb/Mar', savings: '₹3,500/month', shelf: '6mo' },
];

const GOVT_SCHEMES = [
  { name: 'TNEGA', full: 'Tamil Nadu Govt Agri Scheme', desc: 'Subsidized procurement from TN farmer clusters. 15% below market rate for rice & millets.', link: '#', color: '#22c55e' },
  { name: 'Aavin', full: 'Tamil Nadu Cooperative Milk', desc: 'State dairy cooperative supplying milk, curd, butter at government fixed prices to bulk buyers.', link: '#', color: '#00B4D8' },
  { name: 'PM-KISAN', full: 'PM Kisan Samman Nidhi', desc: 'Farmer partnership scheme — purchase directly from enrolled farmers at guaranteed MSP.', link: '#', color: '#F5A623' },
  { name: 'APEDA', full: 'Agri & Processed Food Export', desc: 'Registered exporters with food safety compliance. Good for certified, traceable supply chains.', link: '#', color: '#7C3AED' },
];

// Carbon scorecard base
const CO2_BASE = 1840; // kg/month (current)
const CO2_OPTIMIZED = 820; // kg/month (optimized)

const RECOMMENDATIONS = [
  { id: 'seasonal', label: 'Use Seasonal Produce', co2Reduction: 180, icon: Leaf },
  { id: 'bulk', label: 'Bulk Ordering', co2Reduction: 240, icon: Package },
  { id: 'local', label: 'Local Sourcing', co2Reduction: 350, icon: Award },
  { id: 'certified', label: 'Certified Suppliers', co2Reduction: 50, icon: Award },
];

export default function GreenSourcing() {
  const [activeRecs, setActiveRecs] = useState(new Set());
  const [selectedCertFilter, setSelectedCertFilter] = useState('All');

  const toggleRec = (id) => setActiveRecs(p => {
    const n = new Set(p);
    n.has(id) ? n.delete(id) : n.add(id);
    return n;
  });

  const currentCO2 = CO2_BASE - [...activeRecs].reduce((sum, id) => {
    const r = RECOMMENDATIONS.find(x => x.id === id);
    return sum + (r?.co2Reduction || 0);
  }, 0);

  const co2Pct = Math.round((currentCO2 / CO2_BASE) * 100);

  const doughnutData = {
    labels: ['Current CO₂', 'Saved'],
    datasets: [{ data: [currentCO2, CO2_BASE - currentCO2], backgroundColor: ['rgba(239,68,68,0.7)', 'rgba(0,229,160,0.7)'], borderColor: 'rgba(255,255,255,0.05)', borderWidth: 2 }],
  };

  const currentMonth = new Date().getMonth() + 1;

  return (
    <div className="page-container" style={{ paddingTop: 24 }}>
      <h1 className="section-title gradient-text-violet mb-8">Sustainable & Green Sourcing</h1>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
        {/* 1. Seasonal Calendar */}
        <GlassCard className="p-5">
          <h2 style={{ fontSize: 15, fontFamily: 'Syne, sans-serif', fontWeight: 700, marginBottom: 12, color: 'var(--mint)' }}>
            🌿 Seasonal Sourcing Calendar
          </h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontFamily: 'Syne', padding: '4px 6px', textAlign: 'left' }}>Item</th>
                  {MONTHS.map((m, i) => (
                    <th key={m} style={{ fontSize: 9, color: i + 1 === currentMonth ? 'var(--mint)' : 'rgba(255,255,255,0.3)', fontFamily: 'JetBrains Mono', padding: '4px 3px', textAlign: 'center', fontWeight: i + 1 === currentMonth ? 700 : 400 }}>{m}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Object.entries(SEASONAL).map(([ingr, inSeasonMonths]) => (
                  <tr key={ingr}>
                    <td style={{ fontSize: 11, fontFamily: 'DM Sans', padding: '3px 6px', color: 'rgba(255,255,255,0.7)', whiteSpace: 'nowrap' }}>{ingr}</td>
                    {MONTHS.map((m, i) => {
                      const isIn = inSeasonMonths.includes(i + 1);
                      return (
                        <td key={m} style={{ padding: '2px 2px', textAlign: 'center' }}>
                          <div style={{ width: 16, height: 16, borderRadius: 4, margin: '0 auto', background: isIn ? 'rgba(0,229,160,0.25)' : i + 1 === currentMonth ? 'rgba(245,166,35,0.15)' : 'transparent', border: isIn ? '1px solid rgba(0,229,160,0.4)' : '1px solid rgba(255,255,255,0.04)' }} />
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex gap-4 mt-3">
            <div className="flex items-center gap-1.5"><div style={{ width: 12, height: 12, borderRadius: 3, background: 'rgba(0,229,160,0.25)', border: '1px solid rgba(0,229,160,0.4)' }} /><span style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>In-season</span></div>
            <div className="flex items-center gap-1.5"><div style={{ width: 12, height: 12, borderRadius: 3, background: 'rgba(245,166,35,0.15)', border: '1px solid rgba(255,255,255,0.04)' }} /><span style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>Current month (off-season)</span></div>
          </div>
        </GlassCard>

        {/* 7. Carbon Scorecard */}
        <GlassCard className="p-5">
          <h2 style={{ fontSize: 15, fontFamily: 'Syne, sans-serif', fontWeight: 700, marginBottom: 12, color: '#7C3AED' }}>
            🌍 Carbon Scorecard — What-If Simulator
          </h2>
          <div className="flex gap-6 items-center flex-wrap">
            <div style={{ width: 160 }}>
              <Doughnut data={doughnutData} options={{ plugins: { legend: { display: false } }, cutout: '70%' }} />
              <div className="text-center mt-1">
                <div style={{ fontFamily: 'Orbitron, monospace', fontSize: 22, fontWeight: 700, color: co2Pct < 60 ? '#00E5A0' : '#ef4444' }}>{currentCO2}kg</div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>CO₂ / month</div>
              </div>
            </div>
            <div className="flex-1 flex flex-col gap-2">
              {RECOMMENDATIONS.map(({ id, label, co2Reduction, icon: Icon }) => (
                <button key={id} id={`green-rec-${id}`}
                  onClick={() => toggleRec(id)}
                  className="flex items-center gap-2 p-2.5 rounded-xl text-left transition-all"
                  style={{ background: activeRecs.has(id) ? 'rgba(0,229,160,0.1)' : 'rgba(255,255,255,0.04)', border: `1px solid ${activeRecs.has(id) ? 'rgba(0,229,160,0.35)' : 'rgba(255,255,255,0.08)'}`, cursor: 'pointer', color: activeRecs.has(id) ? 'var(--mint)' : 'rgba(255,255,255,0.65)' }}>
                  <Icon size={14} />
                  <span style={{ fontSize: 12, fontFamily: 'DM Sans, sans-serif', flex: 1 }}>{label}</span>
                  <span style={{ fontSize: 11, fontFamily: 'JetBrains Mono, monospace', color: activeRecs.has(id) ? 'var(--mint)' : 'rgba(255,255,255,0.3)' }}>-{co2Reduction}kg</span>
                </button>
              ))}
            </div>
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
        {/* 2. Certified Supplier Network */}
        <GlassCard className="p-5">
          <h2 style={{ fontSize: 15, fontFamily: 'Syne, sans-serif', fontWeight: 700, marginBottom: 12, color: 'var(--amber)' }}>🏅 Certified Supplier Network</h2>
          <table className="data-table">
            <thead><tr><th>Supplier</th><th>Certification</th><th>CO₂</th><th>Cost</th></tr></thead>
            <tbody>
              {SUPPLIERS.map(s => (
                <tr key={s.name}>
                  <td>
                    <div style={{ fontWeight: 600, fontSize: 12 }}>{s.name}</div>
                    <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)' }}>{s.category}</div>
                  </td>
                  <td style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)' }}>{s.certification}</td>
                  <td><span className="badge" style={{ background: 'rgba(0,229,160,0.1)', color: 'var(--mint)', border: '1px solid rgba(0,229,160,0.25)', fontSize: 10 }}>{s.co2Rating}</span></td>
                  <td><span className="badge" style={{ background: s.costTier === 'Low' ? 'rgba(34,197,94,0.1)' : 'rgba(245,166,35,0.1)', color: s.costTier === 'Low' ? '#22c55e' : 'var(--amber)', border: '1px solid', borderColor: s.costTier === 'Low' ? 'rgba(34,197,94,0.25)' : 'rgba(245,166,35,0.25)', fontSize: 10 }}>{s.costTier}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </GlassCard>

        {/* 3. Bulk Ordering Calendar */}
        <GlassCard className="p-5">
          <h2 style={{ fontSize: 15, fontFamily: 'Syne, sans-serif', fontWeight: 700, marginBottom: 12, color: '#00B4D8' }}>📅 Bulk Ordering Optimizer</h2>
          <div className="flex flex-col gap-3">
            {BULK_MONTHS.map(({ item, month, savings, shelf }) => (
              <div key={item} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ width: 60, textAlign: 'center', background: 'rgba(0,180,216,0.12)', border: '1px solid rgba(0,180,216,0.2)', borderRadius: 8, padding: '6px 4px' }}>
                  <div style={{ fontSize: 9, color: 'rgba(0,180,216,0.8)', fontFamily: 'Syne', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Best</div>
                  <div style={{ fontSize: 11, fontFamily: 'JetBrains Mono', color: '#00B4D8', fontWeight: 700 }}>{month}</div>
                </div>
                <div className="flex-1">
                  <div style={{ fontSize: 13, fontWeight: 600, fontFamily: 'Syne' }}>{item}</div>
                  <div style={{ fontSize: 11, color: '#22c55e', fontFamily: 'JetBrains Mono' }}>{savings}</div>
                </div>
                <span className="badge badge-mint" style={{ fontSize: 9 }}>shelf: {shelf}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Govt Schemes */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {GOVT_SCHEMES.map(({ name, full, desc, link, color }) => (
          <GlassCard key={name} className="p-4" style={{ borderColor: `${color}25` }}>
            <div style={{ fontSize: 18, fontFamily: 'Orbitron, monospace', fontWeight: 700, color, marginBottom: 6 }}>{name}</div>
            <div style={{ fontSize: 11, fontFamily: 'Syne', color: 'rgba(255,255,255,0.5)', marginBottom: 8 }}>{full}</div>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', lineHeight: 1.5, fontFamily: 'DM Sans' }}>{desc}</p>
            <a href={link} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1 mt-3"
              style={{ fontSize: 11, color, fontFamily: 'DM Sans', textDecoration: 'none' }}>
              <ExternalLink size={11} />Learn more
            </a>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
